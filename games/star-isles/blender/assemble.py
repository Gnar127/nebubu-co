"""Static Blender edition. Capture the Three.js meshes with capture.cjs first."""
import json
import math
import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

repo = Path(__file__).resolve().parents[3]
cache = repo / '.verification' / 'isles-blend'
target = repo / 'nebubu-animate' / 'star-isles' / 'Star-Isles.blend'
sys.path.insert(0, str(repo / 'nebubu-animate' / 'honey-town'))
sys.dont_write_bytecode = True
import bakery
import sky
import atelier

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.name = 'Nebubu • 星光镜海'
snapshot = json.loads((cache / 'inventory.json').read_text(encoding='utf-8'))
raw = (cache / 'geometry.dat').read_bytes()
assert len([n for n in snapshot['nodes'] if n['kind']=='actor']) == 65
assert len([n for n in snapshot['nodes'] if n['kind']=='house']) == 64


def array(addr, channels=3, dtype=np.float32):
    return np.frombuffer(raw, dtype=dtype, offset=addr[0], count=addr[1]).reshape(-1, channels)


def zup(v):
    return Vector((v[0], -v[2], v[1]))


def group(name, parent=None):
    col = bpy.data.collections.new(name)
    (parent or scene.collection).children.link(col)
    return col


def link(name, collection, data=None, pos=(0,0,0)):
    obj = bpy.data.objects.new(name, data)
    collection.objects.link(obj)
    obj.location = pos
    if data is None:
        obj.empty_display_size = .35
        obj.empty_display_type = 'PLAIN_AXES'
    return obj


def paint(name, power=0):
    mat = bpy.data.materials.new(name)
    if not mat.node_tree: mat.use_nodes = True
    nodes = mat.node_tree
    bsdf = nodes.nodes.get('Principled BSDF')
    bsdf.inputs['Roughness'].default_value = .84 if not power else .42
    paint = nodes.nodes.new('ShaderNodeVertexColor')
    paint.layer_name = 'Nebubu'
    paint.location = (-470, 205)
    nodes.links.new(paint.outputs['Color'], bsdf.inputs['Base Color'])
    if power:
        nodes.links.new(paint.outputs['Color'], bsdf.inputs['Emission Color'])
        bsdf.inputs['Emission Strength'].default_value = power
    return mat


cotton = paint('Spun cotton • point colours')
lights = paint('Windows & starlight', 1.2)
folders = [group(f'{i+1:02}  {tribe["habitat"]}') for i,tribe in enumerate(snapshot['tribes'])]
folders.extend([group('09  星屿观星台'),group('10  星桥')])
sections = ['garden','landmark','house','station','actor']
titles = ['花园与地形','地标','住宅','工作台','居民']
for i,tribe in enumerate(snapshot['tribes']):
    folders[i]['族群'] = tribe['name']
    for k,v in snapshot['legends'][i].items():
        folders[i][k] = v
sub = [{key:group(f'{i+1:02}  {title}',folders[i]) for key,title in zip(sections,titles)} for i in range(8)]
fields = {'trait':'性格','voice':'心声','morning':'清晨','doing':'白天','evening':'夜晚','item':'礼物','home':'家',
          'work':'工作地','act':'协作','to':'收件编号','give':'委托','thanks':'回信','num':'图鉴编号','scale':'相对身高'}
parts_zh = {'Face':'脸与头饰','Glints':'星瞳','Coat':'衣饰','Paw -1':'右爪','Paw 1':'左爪',
            'Shoe -1':'右脚','Shoe 1':'左脚','Plume':'星尾','shell':'外墙','lights':'灯光'}


def mesh_batch(node, entries, name, collection, parent, pivot):
    # Three.js column-major matrices, with all template transforms applied once.
    vertices, faces, colors = [], [], []
    count = 0
    for part in entries:
        recipe = snapshot['geometry'][part['geom']]
        points = array(recipe['v'])
        indices = array(recipe['idx'], 3, np.uint32).astype(np.int32)
        matrices = array(part['matrices'],16).reshape(-1,4,4)
        coords = points @ matrices[:,:3,:3] + matrices[:,None,3,:3]
        xyz = coords.reshape(-1,3) - np.asarray(pivot,dtype=np.float32)
        vertices.append(np.stack((xyz[:,0],-xyz[:,2],xyz[:,1]),axis=1))
        starts = count + np.arange(len(matrices),dtype=np.int32)*len(points)
        faces.append((indices + starts[:,None,None]).reshape(-1,3))
        tint = np.ones((len(matrices),len(points),4),dtype=np.float32)
        if part['tint']:
            tint[:,:,:3] *= array(part['tint'])[:,None,:]
        if recipe['rgb']:
            tint[:,:,:3] *= array(recipe['rgb'])[None,:,:]
        colors.append(tint.reshape(-1,4))
        count += len(xyz)
    if not count: return
    v, f, col = [np.concatenate(lst) for lst in (vertices, faces, colors)]
    if not np.isfinite(v).all() or not np.isfinite(col).all():
        raise ValueError('Non-finite mesh data in '+name)
    me = bpy.data.meshes.new(name)
    me.vertices.add(len(v))
    me.vertices.foreach_set('co',v.ravel())
    me.loops.add(f.size)
    me.loops.foreach_set('vertex_index',f.ravel())
    me.polygons.add(len(f))
    me.polygons.foreach_set('loop_start',np.arange(0,f.size,3,dtype=np.int32))
    me.polygons.foreach_set('use_smooth',np.ones(len(f),dtype=np.bool_))
    attr = me.color_attributes.new('Nebubu', 'FLOAT_COLOR', 'POINT')
    attr.data.foreach_set('color',col.ravel())
    me.materials.append(lights if entries[0]['lit'] else cotton)
    me.update(calc_edges=True)
    item = link(name,collection,me,zup(pivot)-parent.location)
    item.parent = parent


for node in snapshot['nodes']:
    kind, ix, parts = node['kind'], node['i'], node['parts']
    if not parts: continue
    row = node.get('details') or {}
    col = sub[ix][kind] if ix < 8 else folders[ix]
    label = f'NBB-{row["num"]:02}  '+node['name'] if row else f'{ix+1:02}  '+node['name']
    frame = link(label,col,pos=zup(node['pos']))
    for key,value in row.items():
        frame[fields.get(key,key)] = value
    if kind=='actor':
        for p in parts:
            key = p['label']
            mesh_batch(node,[p],f'NBB-{row["num"]:02} · {parts_zh.get(key,key)}',col,frame,p['origin'])
    else:
        for lit in (False,True):
            batch = [p for p in parts if p['lit']==lit]
            if batch:
                mesh_batch(node,batch,label+(' • 光' if lit else ' • 造型'),col,frame,node['pos'])


def patisserie():
    # Keep the same native layered cake and glazing as the source short film.
    root = bakery.build_bakery()
    collection = root.users_collection[0]
    sub[2]['landmark'].children.link(collection)
    scene.collection.children.unlink(collection)
    root.rotation_euler.z = snapshot['bakery']['angle']
    root.location = zup(snapshot['bakery']['p']) + root.rotation_euler.to_matrix() @ Vector((0,-2.3,0))
    for o in collection.objects:
        if o.type!='MESH': continue
        me = o.data
        mat = np.asarray([tuple(m.diffuse_color) for m in me.materials],dtype=np.float32)
        ids=np.empty(len(me.polygons),np.int32)
        me.polygons.foreach_get('material_index',ids)
        which=np.empty(len(me.polygons),np.int32)
        me.polygons.foreach_get('loop_total',which)
        color = np.repeat(mat[ids],which,axis=0)
        attr=me.color_attributes.new('Nebubu','FLOAT_COLOR','CORNER')
        attr.data.foreach_set('color',color.ravel())


def orbits():
    # The gold & mint halos follow each island below its grassy lip.
    outer = atelier.finish('Halo gold','ffc94c',.3,.46,.65)
    points = atelier.finish('Halo lights','fff19a',.29,.07,2.5)
    for i,o in enumerate(snapshot['islands']):
        layer = sub[i]['garden'] if i<8 else folders[i]
        g = atelier.Batch()
        for j in range(2):
            r=o['r']+1.55+j*.517
            line=[]
            for k in range(145):
                t=math.tau*k/144
                x,y,z=r*math.cos(t),r*math.sin(t),-3.13+.89*math.sin(t*2+i)-.27*j
                line.append((x,y,z))
                if j==0 and k%4==0:
                    g.twinkle(points,x,y,z,.31 if k%12==0 else .173)
            g.wire(points if j==0 else outer,line,.052 if j==0 else .076,6)
        obj=g.bake(f'{i+1:02}  尾星轨迹',layer,(o['x'],-o['z'],0))
        me=obj.data
        attr=me.color_attributes.new('Nebubu','FLOAT_COLOR','POINT')
        attr.data.foreach_set('color',np.tile(np.array([1.,.66,.176,1],np.float32),len(me.vertices)))


def environment():
    sky_elements = sky.build_sky()
    sky_elements['planet'].location = (-21.5,29.,6.8)
    collection = next(c for c in bpy.data.collections if c.name.startswith('Sky •'))
    collection.name='11  远景云海与行星'
    for obj in collection.objects:
        if not obj.parent:
            obj.location *= 5.85
            obj.scale *= 5.85
    world = bpy.data.worlds.new('Dawn • 星光镜海')
    scene.world = world
    if not world.node_tree: world.use_nodes = True
    nodes=world.node_tree.nodes
    links=world.node_tree.links
    skybg=nodes['Background']
    skybg.inputs['Color'].default_value=(.47,.645,.94,1)
    skybg.inputs['Strength'].default_value=.64
    source = nodes.new('ShaderNodeTexCoord')
    vector = nodes.new('ShaderNodeSeparateXYZ')
    gradient = nodes.new('ShaderNodeValToRGB')
    gradient.color_ramp.elements[0].color=(.95,.707,.73,1)
    gradient.color_ramp.elements[1].position=.412
    gradient.color_ramp.elements[1].color=(.053,.19,.523,1)
    gradient.color_ramp.elements.new(.155).color=(.252,.58,.97,1)
    invert=nodes.new('ShaderNodeMath')
    invert.operation='MULTIPLY'
    invert.inputs[1].default_value=-1
    invert.location=(-652,-516)
    camray=nodes.new('ShaderNodeLightPath')
    mix=nodes.new('ShaderNodeMixShader')
    upper=nodes.new('ShaderNodeBackground')
    links.new(source.outputs['Normal'],vector.inputs[0])
    links.new(vector.outputs['Z'],invert.inputs[0])
    links.new(invert.outputs[0],gradient.inputs['Fac'])
    links.new(gradient.outputs['Color'],upper.inputs[0])
    links.new(camray.outputs['Is Camera Ray'],mix.inputs[0])
    links.new(skybg.outputs[0],mix.inputs[1])
    links.new(upper.outputs[0],mix.inputs[2])
    links.new(mix.outputs[0],nodes['World Output'].inputs[0])
    for node,pos in [(source,(-970,-280)),(vector,(-735,-280)),(gradient,(-540,-280)),(upper,(-180,-280)),
                     (skybg,(-180,0)),(camray,(-180,460)),(mix,(100,0)),(nodes['World Output'],(360,0))]:
        node.location=pos
    sun = bpy.data.lights.new('Citrus sunrise','SUN')
    sun.energy=3.18
    sun.angle=math.radians(10)
    sun.color=(1,.8,.596)
    ob=link(sun.name,cameras,sun,(-105,-85,152))
    ob.rotation_euler=(-ob.location).to_track_quat('-Z','Y').to_euler()


def view(index,name,eye,target,lens=35):
    cam=bpy.data.cameras.new(name)
    cam.lens=lens
    cam.clip_end=2000
    ob=link(name,cameras,cam,eye)
    ob.rotation_euler=(Vector(target)-Vector(eye)).to_track_quat('-Z','Y').to_euler()
    scene.timeline_markers.new(name,frame=index).camera=ob
    if index==1: scene.camera=ob
    if index>=10:
        cam.dof.use_dof=True
        cam.dof.focus_distance=(Vector(target)-Vector(eye)).length-.28
        cam.dof.aperture_fstop=1.09
        cam.dof.aperture_blades=7


def views():
    view(1,'01 • The archipelago',(26,-199,209),(0,-18,-1),32)
    for i,loc in enumerate(snapshot['islands'][:8]):
        center = Vector((loc['x'],-loc['z'],0))
        radial = Vector((math.sin(loc['a']),-math.cos(loc['a']),0))
        view(i+2,f'{i+2:02} • '+snapshot['tribes'][i]['habitat'],
             center+radial*19.01+Vector((0,0,3.21)), center+radial*3.89+Vector((0,0,2.89 if i in (0,1,4,7) else 2.34)),22.4)
    view(10,'10 • 在蛋糕店前等你',(-.41,-94.34,1.65),(-.03,-89.71,.974),37)
    for node in snapshot['nodes']:
        if node['kind'] != 'actor' or not node['details']['num']: continue
        num = node['details']['num']
        loc = snapshot['islands'][node['i']]
        center = Vector((loc['x'],-loc['z'],0))
        p = zup(node['pos'])
        front = (p-center).normalized()
        side = Vector((-front.y,front.x,0))
        h = node['details']['scale']
        gaze = p + .31*side + Vector((0,0,1.05*h))
        # Stay inside the open square rather than backing into the cottage behind.
        distance = min(3.88,4.85*h+.49)
        eye = p + front*distance + side*.1 + Vector((0,0,1.39*h))
        view(num+10,f'{num+10:02} • {node["name"]}',eye,gaze,35*distance/(4.85*h+.49))


cameras=group('00  取景  /  1–74')
patisserie()
orbits()
environment()
views()
scene.render.engine='CYCLES'
scene.render.resolution_x=1920
scene.render.resolution_y=1080
scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG'
scene.render.filepath='//renders/'
scene.cycles.samples=24
scene.cycles.use_denoising=True
scene.cycles.max_bounces=4
scene.cycles.diffuse_bounces=2
scene.cycles.glossy_bounces=1
scene.cycles.sample_clamp_indirect=4
scene.view_settings.view_transform='AgX'
scene.view_settings.look='AgX - Medium High Contrast'
scene.view_settings.exposure=.3
scene.frame_start=1
scene.frame_end=74
scene.frame_set(1)
scene['说明']='静态世界模型。第 1 帧总览，2 到 9 帧依次进入八座岛，第 10 帧为原型卜卜特写。第 11 到 74 帧为对应居民肖像，帧号为图鉴编号加 10。'
notes=bpy.data.texts.new('星光镜海 · 导览')
notes.write(scene['说明']+'\n\n'+snapshot['prologue']+'\n')
for i,tribe in enumerate(snapshot['tribes']):
    lore=snapshot['legends'][i]
    notes.write(f"\n第 {i+2} 帧   {tribe['habitat']} · {tribe['name']}\n{lore['story']}\n")
notes.write('\n各岛“居民”集合下的父级空物体记录住处、工作、心声、物品和来往信件。\n角色用分件网格保留定格姿势。切换机位不会改变居民位置。\n')
for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type!='VIEW_3D': continue
        sp=area.spaces.active
        sp.clip_end=2000
        if screen.name in ('Layout','Modeling'):
            sp.overlay.show_overlays=False
            sp.shading.type='SOLID'
            sp.shading.color_type='VERTEX'
            sp.shading.show_cavity=True
            sp.shading.cavity_type='WORLD'
            sp.region_3d.view_distance=232
            if screen.name=='Layout':
                sp.region_3d.view_perspective='CAMERA'
                sp.region_3d.view_camera_zoom=8
bpy.context.preferences.filepaths.save_version=0
target.parent.mkdir(exist_ok=True,parents=True)
print('Inventory:',len(scene.objects),'objects /',len(bpy.data.collections),'collections /',
      sum(len(m.polygons) for m in bpy.data.meshes),'polygons', flush=True)
bpy.ops.wm.save_as_mainfile(filepath=str(target),compress=True)

