"""Render original de Book&Travel. Ejecutar con blender --background --python <archivo>."""
import bpy, math
from mathutils import Vector
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
def material(name,color,roughness=.4,metal=0):
 m=bpy.data.materials.new(name);m.diffuse_color=(*color,1);m.use_nodes=True
 bs=m.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=(*color,1);bs.inputs['Roughness'].default_value=roughness;bs.inputs['Metallic'].default_value=metal
 return m
navy=material('Piel azul medianoche',(0.018,.041,.074),.48)
nodes=navy.node_tree.nodes
noise=nodes.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=170
bump=nodes.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.15;bump.inputs['Distance'].default_value=.025
navy.node_tree.links.new(noise.outputs['Fac'],bump.inputs['Height'])
navy.node_tree.links.new(bump.outputs['Normal'],nodes.get('Principled BSDF').inputs['Normal'])
paper=material('Papel marfil',(.88,.87,.82),.72)
blue=material('Carpeta azul pálido',(.42,.55,.67),.7)
silver=material('Metal cepillado',(.48,.52,.56),.25,.82)
gold=material('Grabado cálido',(.67,.47,.19),.32,.65)
ink=material('Tinta',(.20,.29,.39),.6)
ground=material('Mesa mate',(.76,.81,.84),.85)
def box(name,pos,size,mat,bevel=.03,rot=0):
 bpy.ops.mesh.primitive_cube_add(size=1,location=pos)
 o=bpy.context.object;o.name=name;o.dimensions=size;o.rotation_euler[2]=rot
 bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 o.data.materials.append(mat)
 if bevel:
  b=o.modifiers.new('Bordes suaves','BEVEL');b.width=bevel;b.segments=5
  o.modifiers.new('Normales','WEIGHTED_NORMAL')
 return o
box('Superficie',(0,0,-.12),(200,200,.2),ground,.02)
box('Carpeta',(.35,.22,.025),(3.5,4.5,.075),blue,.06,rot=-.12)
for i in range(6):
 box('Hoja',(.33+i*.018,.25+i*.015,.08+i*.012),(3.18,4.22,.012),paper,.012,rot=-.10+i*.007)
# Líneas impresas sobrias en la hoja superior.
for i in range(10):
 o=box('Línea de texto',(.26,1.8-i*.24,.161),(2.35 if i%3 else 1.8,.012,.002),ink,.001,rot=-.06)
# Documento de viaje cerrado, sin identificación oficial.
a=-.30
center=Vector((-.48,-.24,.23))
def cover_part(name,z,mat,thickness):
 return box(name,(center.x,center.y,z),(2.12,3.0,thickness),mat,.065,rot=a)
cover_part('Cubierta inferior',.208,navy,.055)
cover_part('Canto de páginas',.264,paper,.064)
cover_part('Cubierta superior',.322,navy,.065)
def label(text,x,y,z,size,mat):
 bpy.ops.object.text_add(location=(x,y,z))
 o=bpy.context.object;o.data.body=text;o.data.align_x='CENTER';o.data.size=size;o.data.extrude=.0004
 o.data.materials.append(mat);o.rotation_euler[2]=a
 return o
p=center+Vector((math.sin(-a)*.75,math.cos(a)*.75,0))
label('TRAVEL',p.x,p.y,.357,.19,gold)
p=center+Vector((math.sin(-a)*.48,math.cos(a)*.48,0))
label('DOCUMENTS',p.x,p.y,.357,.085,gold)
# Bolígrafo metálico y tapa.
for z,length,radius,mat in [(.28,2.65,.062,silver),(.28,.8,.067,navy)]:
 bpy.ops.mesh.primitive_cylinder_add(vertices=48,radius=radius,depth=length,location=(2.15,.08,z),rotation=(math.pi/2,0,-.12))
 o=bpy.context.object;o.data.materials.append(mat)
 b=o.modifiers.new('Bisel','BEVEL');b.width=.015;b.segments=4
box('Clip del bolígrafo',(2.15,-.64,.36),(.045,.68,.027),gold,.016,rot=.12)
def light(pos,power,size):
 bpy.ops.object.light_add(type='AREA',location=pos);o=bpy.context.object;o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.rotation_euler=(Vector((0,0,0))-o.location).to_track_quat('-Z','Y').to_euler()
light((-4,-1,8),750,6);light((5,3,5),550,5)
bpy.ops.object.camera_add(location=(6.7,-8.4,11))
camera=bpy.context.object;target=Vector((.1,.15,0))
camera.rotation_euler=(target-camera.location).to_track_quat('-Z','Y').to_euler();camera.data.type='ORTHO';camera.data.ortho_scale=8.2
scene=bpy.context.scene;scene.camera=camera;scene.render.engine='CYCLES';scene.cycles.samples=128;scene.cycles.use_denoising=False
scene.world.color=(.25,.25,.25)
scene.render.resolution_x=1400;scene.render.resolution_y=1100;scene.render.resolution_percentage=100
scene.view_settings.view_transform='AgX'
scene.render.filepath='/tmp/travel-documents.png';bpy.ops.wm.save_as_mainfile(filepath='/tmp/travel-documents.blend')
bpy.ops.render.render(write_still=True)
