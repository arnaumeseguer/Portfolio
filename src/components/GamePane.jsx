import { useEffect, useRef } from 'react'
import { useLanguage } from '../i18n'

// The words that make up the invading formation — swap in whatever you like.
const WORDS = [
  'lorem', 'ipsum', 'TODO', 'placeholder', 'undefined', 'null', 'NaN', 'foo',
  'bar', 'baz', 'FIXME', 'dolor', 'sit amet', 'temp', 'asdf', 'test123',
]

const C = {
  bg: '#000000',
  star: '#ffffff',
  ink: '#d7dae0',
  dim: '#767b8a',
  faint: '#454854',
  gold: '#d8a657',
  sage: '#8fb996',
  sky: '#7aa2c7',
  rust: '#e0645a',
}
const ROW_COLORS = [C.rust, C.gold, C.sage, C.sky, C.ink]
const FONT = '"JetBrains Mono", "Fira Code", Consolas, monospace'
const WORD_FONT = `600 13px ${FONT}`
const WORD_H = 16
const PLAYER_W = 26
const PLAYER_H = 14
const HI_KEY = 'portfolio-invaders-hi'

const rand = (a, b) => a + Math.random() * (b - a)
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

function loadHi() {
  try {
    return Number(localStorage.getItem(HI_KEY)) || 0
  } catch {
    return 0
  }
}
function saveHi(v) {
  try {
    localStorage.setItem(HI_KEY, String(v))
  } catch {
    /* storage unavailable — high score just won't persist */
  }
}

export default function GamePane() {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  // the game loop reads its texts from here, so changing language doesn't restart the game
  const { t } = useLanguage()
  const textRef = useRef(t.game)
  textRef.current = t.game

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf
    let W = 0
    let H = 0

    const stars = Array.from({ length: 60 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.4 + 0.3,
      s: Math.random() * 0.3 + 0.05,
    }))

    // All mutable game state lives here, outside React, so the loop never re-renders.
    const g = {
      state: 'ready', // ready | playing | paused | cleared | over
      score: 0,
      hi: loadHi(),
      lives: 3,
      wave: 1,
      player: { x: 0, invuln: 0 },
      bullets: [],
      enemyBullets: [],
      particles: [],
      enemies: [],
      form: { x: 0, y: 0, dir: 1, total: 1 },
      cooldown: 0,
      fireTimer: 1,
      bannerTimer: 0,
      overAt: 0,
      keys: new Set(),
      touchX: null, // where the finger is while it's down; the ship follows it
    }
    const coarse = window.matchMedia('(pointer: coarse)').matches

    function resize() {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (!w || !h) return // tab hidden — keep the last size
      const dpr = window.devicePixelRatio || 1
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const first = W === 0
      W = w
      H = h
      if (first) g.player.x = W / 2
      g.player.x = clamp(g.player.x, PLAYER_W / 2, W - PLAYER_W / 2)
    }
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()

    const playerY = () => H - 34

    function spawnWave() {
      ctx.font = WORD_FONT
      const cellW = Math.max(...WORDS.map((w) => ctx.measureText(w).width)) + 18
      const cols = clamp(Math.floor((W * 0.72) / cellW), 3, 8)
      const rows = clamp(2 + Math.ceil(g.wave / 2), 3, 5)
      const rowH = 30
      // shuffled per wave so rows don't repeat the same pattern
      const pool = [...WORDS].sort(() => Math.random() - 0.5)
      g.enemies = []
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const word = pool[(r * cols + c) % pool.length]
          const w = ctx.measureText(word).width
          g.enemies.push({
            word,
            w,
            ox: c * cellW + (cellW - w) / 2,
            oy: r * rowH,
            col: c,
            color: ROW_COLORS[r % ROW_COLORS.length],
            points: (rows - r) * 10,
            alive: true,
          })
        }
      }
      g.form = { x: (W - cols * cellW) / 2, y: 52, dir: 1, total: g.enemies.length }
      g.bullets = []
      g.enemyBullets = []
      g.fireTimer = 1.2
    }

    function newGame() {
      g.score = 0
      g.lives = 3
      g.wave = 1
      g.particles = []
      g.player.x = W / 2
      g.player.invuln = 0
      spawnWave()
      g.state = 'playing'
    }

    function burst(e) {
      ctx.font = WORD_FONT
      let cx = g.form.x + e.ox
      for (const ch of e.word) {
        const cw = ctx.measureText(ch).width
        g.particles.push({
          ch,
          x: cx,
          y: g.form.y + e.oy,
          vx: rand(-90, 90),
          vy: rand(-140, -20),
          rot: 0,
          vr: rand(-6, 6),
          life: 1,
          color: e.color,
        })
        cx += cw
      }
    }

    function hitPlayer() {
      g.lives -= 1
      g.player.invuln = 1.6
      g.enemyBullets = []
      for (let i = 0; i < 14; i++) {
        g.particles.push({
          ch: '*',
          x: g.player.x,
          y: playerY(),
          vx: rand(-120, 120),
          vy: rand(-160, 20),
          rot: 0,
          vr: rand(-8, 8),
          life: 1,
          color: C.gold,
        })
      }
      if (g.lives <= 0) gameOver()
    }

    function gameOver() {
      g.state = 'over'
      g.overAt = performance.now()
      if (g.score > g.hi) {
        g.hi = g.score
        saveHi(g.hi)
      }
    }

    function update(dt) {
      // particles keep animating in every state
      for (const p of g.particles) {
        p.vy += 260 * dt
        p.x += p.vx * dt
        p.y += p.vy * dt
        p.rot += p.vr * dt
        p.life -= dt * 0.9
      }
      g.particles = g.particles.filter((p) => p.life > 0)

      if (g.state === 'cleared') {
        g.bannerTimer -= dt
        if (g.bannerTimer <= 0) {
          g.wave += 1
          spawnWave()
          g.state = 'playing'
        }
        return
      }
      if (g.state !== 'playing') return

      // player
      const speed = 280
      if (g.keys.has('left')) g.player.x -= speed * dt
      if (g.keys.has('right')) g.player.x += speed * dt
      if (g.touchX !== null) g.player.x += clamp(g.touchX - g.player.x, -speed * 1.6 * dt, speed * 1.6 * dt)
      g.player.x = clamp(g.player.x, PLAYER_W / 2, W - PLAYER_W / 2)
      g.player.invuln = Math.max(0, g.player.invuln - dt)
      g.cooldown -= dt
      if (g.keys.has('fire') && g.cooldown <= 0 && g.bullets.length < 2) {
        g.bullets.push({ x: g.player.x, y: playerY() - PLAYER_H })
        g.cooldown = 0.32
      }

      // formation movement
      const alive = g.enemies.filter((e) => e.alive)
      const pace = (34 + g.wave * 8) * (1 + 2.2 * (1 - alive.length / g.form.total))
      g.form.x += g.form.dir * pace * dt
      let minX = Infinity
      let maxX = -Infinity
      let maxY = -Infinity
      for (const e of alive) {
        minX = Math.min(minX, g.form.x + e.ox)
        maxX = Math.max(maxX, g.form.x + e.ox + e.w)
        maxY = Math.max(maxY, g.form.y + e.oy + WORD_H)
      }
      if ((g.form.dir > 0 && maxX > W - 12) || (g.form.dir < 0 && minX < 12)) {
        g.form.dir *= -1
        g.form.x += g.form.dir * 2
        g.form.y += 14
      }
      if (maxY >= playerY() - PLAYER_H - 4) {
        gameOver()
        return
      }

      // player bullets
      for (const b of g.bullets) b.y -= 460 * dt
      g.bullets = g.bullets.filter((b) => {
        if (b.y < -10) return false
        for (const e of alive) {
          if (!e.alive) continue
          const ex = g.form.x + e.ox
          const ey = g.form.y + e.oy
          if (b.x >= ex - 2 && b.x <= ex + e.w + 2 && b.y <= ey + WORD_H && b.y >= ey - 8) {
            e.alive = false
            g.score += e.points * g.wave
            burst(e)
            return false
          }
        }
        return true
      })

      // enemy fire: a random word at the bottom of its column shoots back
      g.fireTimer -= dt
      if (g.fireTimer <= 0 && alive.length) {
        const bottoms = new Map()
        for (const e of g.enemies) {
          if (!e.alive) continue
          const cur = bottoms.get(e.col)
          if (!cur || e.oy > cur.oy) bottoms.set(e.col, e)
        }
        const shooters = [...bottoms.values()]
        const s = shooters[Math.floor(Math.random() * shooters.length)]
        g.enemyBullets.push({
          x: g.form.x + s.ox + s.w / 2,
          y: g.form.y + s.oy + WORD_H,
          vy: 150 + g.wave * 18,
          color: s.color,
        })
        g.fireTimer = rand(0.5, 1.3) / (1 + g.wave * 0.15)
      }

      const py = playerY()
      g.enemyBullets = g.enemyBullets.filter((b) => {
        b.y += b.vy * dt
        if (b.y > H + 10) return false
        if (
          g.player.invuln <= 0 &&
          Math.abs(b.x - g.player.x) < PLAYER_W / 2 &&
          b.y >= py - PLAYER_H &&
          b.y <= py + 2
        ) {
          hitPlayer()
          return false
        }
        return true
      })

      if (g.state === 'playing' && g.enemies.every((e) => !e.alive)) {
        g.state = 'cleared'
        g.bannerTimer = 1.6
        g.bullets = []
        g.enemyBullets = []
      }
    }

    function drawShip(x, y, color, scale = 1) {
      const w = (PLAYER_W / 2) * scale
      const h = PLAYER_H * scale
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.moveTo(x, y - h)
      ctx.lineTo(x + w, y)
      ctx.lineTo(x + w * 0.35, y - h * 0.25)
      ctx.lineTo(x - w * 0.35, y - h * 0.25)
      ctx.lineTo(x - w, y)
      ctx.closePath()
      ctx.fill()
    }

    function centerText(lines) {
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      const cy = H / 2 - (lines.length - 1) * 14
      lines.forEach(([text, font, color], i) => {
        ctx.font = font
        ctx.fillStyle = color
        ctx.fillText(text, W / 2, cy + i * 28)
      })
    }

    function draw(now) {
      const tx = textRef.current
      ctx.fillStyle = C.bg
      ctx.fillRect(0, 0, W, H)

      ctx.fillStyle = C.star
      for (const st of stars) {
        const y = (st.y * H + now * st.s * 0.02) % H
        ctx.beginPath()
        ctx.arc(st.x * W, y, st.r, 0, Math.PI * 2)
        ctx.fill()
      }

      if (g.state === 'ready') {
        centerText([
          [tx.title, `700 22px ${FONT}`, C.gold],
          [coarse ? tx.startTouch : tx.start, `400 13px ${FONT}`, C.ink],
          [coarse ? tx.controlsTouch : tx.controls, `400 12px ${FONT}`, C.dim],
        ])
        return
      }

      // enemies
      ctx.font = WORD_FONT
      ctx.textAlign = 'left'
      ctx.textBaseline = 'top'
      for (const e of g.enemies) {
        if (!e.alive) continue
        ctx.fillStyle = e.color
        ctx.fillText(e.word, g.form.x + e.ox, g.form.y + e.oy)
      }

      // bullets
      ctx.fillStyle = C.sage
      for (const b of g.bullets) ctx.fillRect(b.x - 1, b.y, 2, 10)
      ctx.font = `700 14px ${FONT}`
      ctx.textAlign = 'center'
      for (const b of g.enemyBullets) {
        ctx.fillStyle = b.color
        ctx.fillText(';', b.x, b.y)
      }

      // particles
      ctx.font = WORD_FONT
      ctx.textBaseline = 'middle'
      for (const p of g.particles) {
        ctx.save()
        ctx.globalAlpha = clamp(p.life, 0, 1)
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.fillStyle = p.color
        ctx.fillText(p.ch, 0, 0)
        ctx.restore()
      }

      // player (blinks while invulnerable)
      const blink = g.player.invuln > 0 && Math.floor(now / 90) % 2 === 0
      if (g.state !== 'over' && !blink) drawShip(g.player.x, playerY(), C.gold)

      // ground line
      ctx.fillStyle = C.faint
      ctx.fillRect(0, H - 14, W, 1)

      // HUD
      ctx.font = `500 12px ${FONT}`
      ctx.textBaseline = 'top'
      ctx.textAlign = 'left'
      ctx.fillStyle = C.dim
      ctx.fillText(`${tx.score} `, 14, 14)
      ctx.fillStyle = C.ink
      ctx.fillText(String(g.score).padStart(6, '0'), 14 + ctx.measureText(`${tx.score} `).width, 14)
      ctx.textAlign = 'center'
      ctx.fillStyle = C.dim
      ctx.fillText(W < 520 ? `${tx.wave} ${g.wave}` : `${tx.wave} ${g.wave}   ${tx.hi} ${String(Math.max(g.hi, g.score)).padStart(6, '0')}`, W / 2 + (W < 520 ? 24 : 0), 14)
      for (let i = 0; i < g.lives; i++) drawShip(W - 20 - i * 22, 26, C.gold, 0.6)

      if (g.state === 'paused') {
        centerText([
          [tx.paused, `700 20px ${FONT}`, C.ink],
          [coarse ? tx.resumeTouch : tx.resume, `400 13px ${FONT}`, C.ink],
          [coarse ? tx.controlsTouch : tx.controls, `400 12px ${FONT}`, C.dim],
        ])
      } else if (g.state === 'cleared') {
        centerText([
          [`${tx.wave} ${g.wave} ${tx.cleared}`, `700 20px ${FONT}`, C.sage],
          [tx.ready, `400 13px ${FONT}`, C.dim],
        ])
      } else if (g.state === 'over') {
        centerText([
          [tx.over, `700 22px ${FONT}`, C.rust],
          [`${tx.score} ${g.score}${g.score > 0 && g.score >= g.hi ? `  · ${tx.record}` : ''}`, `500 13px ${FONT}`, C.ink],
          [coarse ? tx.againTouch : tx.again, `400 13px ${FONT}`, C.ink],
        ])
      }
    }

    let last = performance.now()
    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (W && H) {
        update(dt)
        draw(now)
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    // --- input: only while the game pane has focus, so the terminal still gets keys ---
    const KEYMAP = {
      ArrowLeft: 'left',
      a: 'left',
      A: 'left',
      ArrowRight: 'right',
      d: 'right',
      D: 'right',
      ' ': 'fire',
      ArrowUp: 'fire',
    }
    function start() {
      if (g.state === 'ready') newGame()
      else if (g.state === 'over' && performance.now() - g.overAt > 600) newGame()
      else if (g.state === 'paused') g.state = 'playing'
    }
    function onKeyDown(e) {
      const action = KEYMAP[e.key]
      if (action || e.key === 'p' || e.key === 'P' || e.key === 'Escape') e.preventDefault()
      if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') {
        if (g.state === 'playing') g.state = 'paused'
        else if (g.state === 'paused') g.state = 'playing'
        return
      }
      if (action === 'fire' && g.state !== 'playing' && g.state !== 'cleared') {
        start()
        return
      }
      if (action) g.keys.add(action)
    }
    function onKeyUp(e) {
      const action = KEYMAP[e.key]
      if (action) g.keys.delete(action)
    }
    function onBlur() {
      g.keys.clear()
      if (g.state === 'playing') g.state = 'paused'
    }
    function onMouseDown() {
      wrap.focus()
      if (g.state === 'paused') g.state = 'playing'
    }
    // Touch: a tap starts the game; holding shoots and the ship follows the finger.
    const touchX = (e) => e.clientX - canvas.getBoundingClientRect().left
    function onPointerDown(e) {
      if (e.pointerType === 'mouse') return
      if (g.state !== 'playing' && g.state !== 'cleared') start()
      g.touchX = touchX(e)
      g.keys.add('fire')
    }
    function onPointerMove(e) {
      if (g.touchX !== null && e.pointerType !== 'mouse') g.touchX = touchX(e)
    }
    function onPointerUp(e) {
      if (e.pointerType === 'mouse') return
      g.touchX = null
      g.keys.delete('fire')
    }
    wrap.addEventListener('pointerdown', onPointerDown)
    wrap.addEventListener('pointermove', onPointerMove)
    wrap.addEventListener('pointerup', onPointerUp)
    wrap.addEventListener('pointercancel', onPointerUp)
    wrap.addEventListener('keydown', onKeyDown)
    wrap.addEventListener('keyup', onKeyUp)
    wrap.addEventListener('blur', onBlur)
    wrap.addEventListener('mousedown', onMouseDown)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      wrap.removeEventListener('pointerdown', onPointerDown)
      wrap.removeEventListener('pointermove', onPointerMove)
      wrap.removeEventListener('pointerup', onPointerUp)
      wrap.removeEventListener('pointercancel', onPointerUp)
      wrap.removeEventListener('keydown', onKeyDown)
      wrap.removeEventListener('keyup', onKeyUp)
      wrap.removeEventListener('blur', onBlur)
      wrap.removeEventListener('mousedown', onMouseDown)
    }
  }, [])

  return (
    <div ref={wrapRef} tabIndex={0} className="relative h-full touch-none select-none outline-none">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  )
}
