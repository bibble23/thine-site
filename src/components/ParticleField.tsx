import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 1000)
    camera.position.z = 6

    const count = 8000
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)

    const palette = [
      new THREE.Color('#C79A5B'), // amber warm
      new THREE.Color('#F29A3F'), // amber bright
      new THREE.Color('#3D2A4A'), // plum light
      new THREE.Color('#F7F1E6'), // cream
      new THREE.Color('#1A1020'), // near-black plum
    ]
    const weights = [0.35, 0.15, 0.25, 0.1, 0.15]

    for (let i = 0; i < count; i++) {
      // Sphere distribution with some clustering
      const phi = Math.acos(2 * Math.random() - 1)
      const theta = Math.random() * Math.PI * 2
      const r = 2.5 + Math.random() * 3.5

      positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)

      const rand = Math.random()
      let cumulative = 0
      let chosen = palette[0]
      for (let j = 0; j < palette.length; j++) {
        cumulative += weights[j]
        if (rand < cumulative) { chosen = palette[j]; break }
      }

      colors[i * 3]     = chosen.r
      colors[i * 3 + 1] = chosen.g
      colors[i * 3 + 2] = chosen.b
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const material = new THREE.PointsMaterial({
      size: 0.018,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    })

    const points = new THREE.Points(geometry, material)
    scene.add(points)

    let animId: number
    let t = 0

    const tick = () => {
      animId = requestAnimationFrame(tick)
      t += 0.0004
      points.rotation.y = t * 0.6
      points.rotation.x = Math.sin(t * 0.3) * 0.2
      renderer.render(scene, camera)
    }

    tick()

    const onResize = () => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  )
}
