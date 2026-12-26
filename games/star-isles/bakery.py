"""Offline asset build, Blender 5.2. Export our original patisserie in glTF coordinates."""
import bpy, sys, gzip
from pathlib import Path
here=Path(__file__).resolve().parent
sys.path.insert(0,str(here.parents[1]/'nebubu-animate'/'honey-town'))
sys.dont_write_bytecode=True
from bakery import build_bakery
bpy.ops.wm.read_factory_settings(use_empty=True)
root=build_bakery()
root.location.y=-2.3
out=here.parents[1]/'.verification'/'isles'/'bakery.glb'
out.parent.mkdir(exist_ok=True,parents=True)
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB',export_animations=False,export_cameras=False,export_texcoords=False)
(here/'bakery.glb.gz').write_bytes(gzip.compress(out.read_bytes(),compresslevel=9,mtime=0))