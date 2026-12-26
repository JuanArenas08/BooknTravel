"""Exporta geometría del render original para el componente WebGL de OGL."""
import bpy,json
from pathlib import Path
bpy.ops.wm.open_mainfile(filepath='/tmp/travel-documents.blend')
deps=bpy.context.evaluated_depsgraph_get()
objects=[]
for obj in bpy.context.scene.objects:
 if obj.type not in ('MESH','FONT') or obj.name=='Superficie':continue
 evaluated=obj.evaluated_get(deps);mesh=evaluated.to_mesh();mesh.calc_loop_triangles()
 positions=[];normals=[]
 matrix=obj.matrix_world
 normal_matrix=matrix.to_3x3().inverted().transposed()
 for tri in mesh.loop_triangles:
  for loopindex in tri.loops:
   loop=mesh.loops[loopindex]
   p=matrix@mesh.vertices[loop.vertex_index].co
   n=(normal_matrix@mesh.corner_normals[loopindex].vector).normalized()
   positions.extend(round(v,5) for v in p)
   normals.extend(round(v,5) for v in n)
 mat=obj.data.materials[0] if obj.data.materials else None
 color=list(mat.diffuse_color[:3]) if mat else [.8,.8,.8]
 objects.append({'name':obj.name,'position':positions,'normal':normals,'color':color})
 evaluated.to_mesh_clear()
with open(Path(__file__).resolve().parents[2] / 'public/photos/travel-documents-model.json','w') as f:json.dump(objects,f,separators=(',',':'))
print('Objetos',len(objects))
