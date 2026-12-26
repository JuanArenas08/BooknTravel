import { useEffect, useRef, useState } from 'react'
import { Renderer, Camera, Transform, Geometry, Mesh, Program } from 'ogl'

const vertex = `
attribute vec3 position;
attribute vec3 normal;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform mat3 normalMatrix;
varying vec3 n;
varying vec3 v;
void main() {
  vec4 p = modelViewMatrix * vec4(position, 1.0);
  n = normalize(normalMatrix * normal);
  v = p.xyz;
  gl_Position = projectionMatrix * p;
}`
const fragment = `
precision highp float;
uniform vec3 color;
varying vec3 n;
varying vec3 v;
void main() {
  vec3 norm = normalize(n);
  vec3 light = normalize(vec3(-0.6, 1.0, 1.0));
  float diffuse = max(0.0, dot(norm, light));
  float specular = pow(max(dot(reflect(-light, norm), normalize(-v)), 0.0), 32.0);
  vec3 surface = color * (0.4 + diffuse * 0.7) + vec3(specular * 0.12);
  gl_FragColor = vec4(pow(surface, vec3(0.4545)), 1.0);
}`

export default function DocumentModel() {
  const container = useRef(null)
  const rotate = useRef(() => {})
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const host = container.current
    let renderer, resize, alive = true
    const controller = new AbortController()
    async function init() {
      try {
        renderer = new Renderer({ dpr: Math.min(window.devicePixelRatio || 1, 1.5), antialias: true })
        const gl = renderer.gl
        gl.clearColor(.87, .90, .92, 1)
        gl.canvas.setAttribute('role', 'img')
        gl.canvas.setAttribute('aria-label', 'Modelo 3D de documentos de viaje, carpeta y bolígrafo')
        host.appendChild(gl.canvas)
        const response = await fetch(import.meta.env.BASE_URL + 'photos/travel-documents-model.json', { signal: controller.signal })
        if (!response.ok) throw new Error('model')
        const objects = await response.json()
        if (!alive) return
        const scene = new Transform()
        scene.rotation.x = -Math.PI / 2
        const camera = new Camera(gl, { fov: 36, near: .1, far: 100 })
        let angle = .55
        const draw = () => {
          camera.position.set(Math.sin(angle) * 8, 8, Math.cos(angle) * 8)
          camera.lookAt([0, 0, 0])
          renderer.render({ scene, camera })
        }
        for (const data of objects) {
          const geometry = new Geometry(gl, {
            position: { size: 3, data: new Float32Array(data.position) },
            normal: { size: 3, data: new Float32Array(data.normal) },
          })
          const program = new Program(gl, { vertex, fragment, uniforms: { color: { value: data.color } } })
          new Mesh(gl, { geometry, program }).setParent(scene)
        }
        resize = new ResizeObserver(() => {
          const width = host.clientWidth
          renderer.setSize(width, width * 11 / 14)
          camera.perspective({ aspect: 14 / 11 })
          draw()
        })
        resize.observe(host)
        rotate.current = direction => { angle += direction * .3; draw() }
        setStatus('ready')
      } catch (error) {
        if (alive && error.name !== 'AbortError') setStatus('error')
      }
    }
    init()
    return () => {
      alive = false
      controller.abort()
      resize?.disconnect()
      rotate.current = () => {}
      renderer?.gl.getExtension('WEBGL_lose_context')?.loseContext()
      host.replaceChildren()
    }
  }, [])

  return (
    <div className="document-model">
      <div ref={container} className="document-model__canvas" hidden={status === 'error'} />
      {status !== 'ready' && <img src={import.meta.env.BASE_URL + 'photos/travel-documents.webp'} alt="Documentos de viaje, carpeta y bolígrafo" />}
      {status === 'ready' && (
        <div className="document-model__controls" role="group" aria-label="Girar modelo 3D">
          <button type="button" onClick={() => rotate.current(-1)}>Girar izquierda</button>
          <button type="button" onClick={() => rotate.current(1)}>Girar derecha</button>
        </div>
      )}
      {status === 'error' && <p role="status" className="document-model__error">Vista estática de los documentos.</p>}
    </div>
  )
}
