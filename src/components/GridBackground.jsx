import { useEffect, useRef } from 'react'
import { useTheme } from '../theme'

const CELL = 44 // size of each square, in pixels
const SPEED = 7.5 // pixels per second

// Screens don't show half a value as half the light. `curve` makes up for it, so a line adds up
// to the same light wherever it is; on white the effect is so small that it isn't needed.
const THEMES = {
  dark: { page: [0, 0, 0], line: [0.149, 0.153, 0.184], curve: 1 / 1.8 }, // #000000, #26272f
  light: { page: [1, 1, 1], line: [0.69, 0.698, 0.741], curve: 1 }, // #ffffff, #b0b2bd
}

// Two triangles that cover the whole canvas: all the drawing is in the fragment shader.
const VERTEX = `
attribute vec2 corner;
void main() { gl_Position = vec4(corner, 0.0, 1.0); }`

// Runs on the graphics card, once per pixel and frame.
const FRAGMENT = `
precision highp float;
uniform vec2 size;      // canvas, in real pixels
uniform float cell;     // square, in real pixels
uniform float offset;   // how far the grid has moved, in real pixels
uniform float scale;    // real pixels per CSS pixel
uniform float strength; // 0 to 1
uniform vec3 page;
uniform vec3 line;
uniform float curve;

// Light of the lines at each point. A line that moves slowly is nearly always between two
// pixels, and with hard edges it dims there and lights up again: it flickers. This soft
// profile (a cosine, 3 pixels wide) always adds up to the same light, wherever it is.
vec2 lines(vec2 p) {
  vec2 distance = abs(mod(p - offset + cell * 0.5, cell) - cell * 0.5) / scale;
  vec2 wave = cos(3.14159265 * min(distance, 1.5) / 3.0);
  return wave * wave;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
  vec2 l = lines(p);
  float light = l.x + l.y - l.x * l.y;
  // The lines fade into the page from the center to the edges.
  float far = length((p - size * 0.5) / (size * 0.5)) / 1.41421356;
  float fade = 1.0 - clamp((far - 0.2) / 0.55, 0.0, 1.0);
  vec3 color = mix(page, line, pow(light, curve) * fade * strength);
  // Colors this close have few steps, and a whole line would jump from one to the next at once.
  // A grain of half a step, too faint to see, spreads those jumps out.
  float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
  gl_FragColor = vec4(color + grain / 255.0, 1.0);
}`

// Prepares the graphics card and returns draw(offset), or null if it can't be used.
function createRenderer(canvas, strength, { page, line, curve }) {
  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    depth: false,
    // Without a real graphics card this would be slow: better a still grid.
    failIfMajorPerformanceCaveat: true,
  })
  if (!gl) return null

  const program = gl.createProgram()
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  const corner = gl.getAttribLocation(program, 'corner')
  gl.enableVertexAttribArray(corner)
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0)

  const uniform = (name) => gl.getUniformLocation(program, name)
  const [size, cell, offset, scale] = ['size', 'cell', 'offset', 'scale'].map(uniform)
  gl.uniform1f(uniform('strength'), strength)
  gl.uniform3fv(uniform('page'), page)
  gl.uniform3fv(uniform('line'), line)
  gl.uniform1f(uniform('curve'), curve)

  return (position) => {
    const dpr = window.devicePixelRatio || 1
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(size, canvas.width, canvas.height)
    gl.uniform1f(cell, CELL * dpr)
    gl.uniform1f(offset, position * dpr)
    gl.uniform1f(scale, dpr)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  }
}

// The drifting grid behind the Home tab and the simple view's pages. `strength`: 0 to 1.
export default function GridBackground({ strength = 1 }) {
  const boxRef = useRef(null)
  const { theme } = useTheme()

  useEffect(() => {
    const box = boxRef.current
    // Made here and not in the JSX because a canvas can't be reused once its graphics
    // context is released, and it has to be: browsers only allow a few at a time.
    const canvas = document.createElement('canvas')
    canvas.className = 'absolute inset-0 h-full w-full'
    const draw = createRenderer(canvas, strength, THEMES[theme])
    if (!draw) return // the still grid of index.css is already there, behind
    box.append(canvas)

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0

    function frame(now) {
      // The position depends only on the clock, so it carries on when changing tabs.
      draw(reducedMotion.matches ? 0 : ((now / 1000) * SPEED) % CELL)
    }
    function loop(now) {
      frame(now)
      raf = requestAnimationFrame(loop)
    }
    // One still frame for visitors who asked their system for less motion.
    function start() {
      cancelAnimationFrame(raf)
      if (reducedMotion.matches) frame(0)
      else raf = requestAnimationFrame(loop)
    }

    const observer = new ResizeObserver(() => {
      const dpr = window.devicePixelRatio || 1
      canvas.width = Math.round(box.clientWidth * dpr)
      canvas.height = Math.round(box.clientHeight * dpr)
      frame(performance.now()) // resizing clears the canvas: repaint now to avoid a flash
    })
    observer.observe(box)
    reducedMotion.addEventListener('change', start)
    // If the system takes the graphics card away, the still grid comes back into view.
    const onLost = () => {
      cancelAnimationFrame(raf)
      canvas.remove()
    }
    canvas.addEventListener('webglcontextlost', onLost)
    start()

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      reducedMotion.removeEventListener('change', start)
      canvas.removeEventListener('webglcontextlost', onLost)
      canvas.getContext('webgl')?.getExtension('WEBGL_lose_context')?.loseContext()
      canvas.remove()
    }
  }, [strength, theme])

  return (
    <div ref={boxRef} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="grid-still absolute inset-0" style={{ opacity: strength }} />
    </div>
  )
}
