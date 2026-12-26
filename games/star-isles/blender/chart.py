"""Optional. Render an orthographic island atlas for the in-game route selector."""
from pathlib import Path
import bpy
from mathutils import Vector
s=bpy.context.scene
s.frame_set(1)
cam=s.camera
cam.data.type='ORTHO'
cam.data.ortho_scale=224
cam.location=(0,-162,211)
cam.rotation_euler=(Vector((0,0,0))-cam.location).to_track_quat('-Z','Y').to_euler()
s.render.resolution_x=1344
s.render.resolution_y=1068
s.render.resolution_percentage=100
s.render.image_settings.file_format='WEBP'
s.render.image_settings.quality=93
s.render.image_settings.color_mode='RGB'
s.render.filepath=str(Path(__file__).resolve().parents[1]/'chart.webp')
s.cycles.samples=14
prefs=bpy.context.preferences.addons['cycles'].preferences
prefs.compute_device_type='CUDA'
devices=prefs.get_devices_for_type('CUDA')
for d in devices:d.use=(d.type=='CUDA')
s.cycles.device='GPU' if any(d.use for d in devices) else 'CPU'
bpy.ops.render.render(write_still=True)