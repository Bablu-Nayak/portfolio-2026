import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { usePrefersReducedMotion } from '../hooks/useReducedMotionSafe'

interface HeroArchitecture3DProps {
  scrollProgress?: number
}

export function HeroArchitecture3D({ scrollProgress = 0 }: HeroArchitecture3DProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef(scrollProgress)
  const reducedMotion = usePrefersReducedMotion()
  const [webglFailed, setWebglFailed] = useState(false)

  useEffect(() => {
    scrollRef.current = scrollProgress
  }, [scrollProgress])

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return

    const container = containerRef.current
    let renderer: THREE.WebGLRenderer | null = null
    let frameId = 0

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      setWebglFailed(true)
      return
    }

    const width = container.clientWidth || 640
    const height = container.clientHeight || 520

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height, false)
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100)
    camera.position.set(0, 0.25, 8.6)

    // Studio Lighting
    const ambient = new THREE.AmbientLight(0xdbeafe, 0.75)
    scene.add(ambient)

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2)
    keyLight.position.set(5, 6, 7)
    scene.add(keyLight)

    const lavenderRim = new THREE.DirectionalLight(0xa78bfa, 1.55)
    lavenderRim.position.set(-6, 4, -4)
    scene.add(lavenderRim)

    const cobaltGlow = new THREE.PointLight(0x2563eb, 4.2, 16)
    cobaltGlow.position.set(2.2, -1.2, 3.2)
    scene.add(cobaltGlow)

    const cyanGlow = new THREE.PointLight(0x06b6d4, 3.4, 14)
    cyanGlow.position.set(-2.4, 1.6, 2.4)
    scene.add(cyanGlow)

    // Main sculptural architecture group
    const root = new THREE.Group()
    scene.add(root)

    const geometries: THREE.BufferGeometry[] = []
    const materials: THREE.Material[] = []

    const ivoryMat = new THREE.MeshStandardMaterial({
      color: 0xf4f2ea,
      roughness: 0.28,
      metalness: 0.08,
    })
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x1a1e29,
      roughness: 0.34,
      metalness: 0.68,
    })
    const cobaltMat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.28,
      roughness: 0.22,
      metalness: 0.55,
    })
    const cyanGlassMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.4,
      roughness: 0.14,
      metalness: 0.3,
      transparent: true,
      opacity: 0.72,
    })
    const lavenderNodeMat = new THREE.MeshStandardMaterial({
      color: 0xa78bfa,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.55,
      roughness: 0.2,
      metalness: 0.4,
    })
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    })

    materials.push(ivoryMat, obsidianMat, cobaltMat, cyanGlassMat, lavenderNodeMat, wireMat)

    // Helper for clean structural modules
    const addBlock = (
      w: number,
      h: number,
      d: number,
      x: number,
      y: number,
      z: number,
      mat: THREE.Material,
      rx = 0,
      ry = 0,
      rz = 0
    ) => {
      const geo = new THREE.BoxGeometry(w, h, d)
      geometries.push(geo)
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(x, y, z)
      mesh.rotation.set(rx, ry, rz)
      root.add(mesh)
      return mesh
    }

    // Interlocking Cross-Architecture Pillars
    const floatingBlocks: { mesh: THREE.Mesh; basePos: THREE.Vector3; phase: number; amp: number }[] = []

    const registerFloat = (mesh: THREE.Mesh, phase: number, amp = 0.08) => {
      floatingBlocks.push({
        mesh,
        basePos: mesh.position.clone(),
        phase,
        amp,
      })
    }

    // Primary interlocking beams
    registerFloat(addBlock(0.55, 2.9, 0.55, -1.45, 0.1, 0.25, ivoryMat), 0.2, 0.07)
    registerFloat(addBlock(2.2, 0.48, 0.48, -1.45, 0.42, 0.25, obsidianMat), 0.9, 0.06)
    registerFloat(addBlock(0.62, 0.62, 0.95, -1.45, -0.78, 0.42, cobaltMat), 1.4, 0.08)

    registerFloat(addBlock(0.52, 3.1, 0.52, 1.48, -0.15, -0.2, obsidianMat), 2.1, 0.07)
    registerFloat(addBlock(2.3, 0.46, 0.46, 1.38, -0.45, -0.2, ivoryMat), 2.7, 0.06)
    registerFloat(addBlock(0.75, 0.5, 0.85, 1.55, 0.72, -0.15, cobaltMat), 3.3, 0.09)

    // Upper & lower bridge beams
    registerFloat(addBlock(3.2, 0.36, 0.38, 0.05, 1.12, 0.05, ivoryMat, 0, 0.1, 0), 1.1, 0.05)
    registerFloat(addBlock(2.8, 0.34, 0.42, -0.08, -1.18, 0.12, obsidianMat, 0, -0.08, 0), 4.0, 0.05)

    // Precision layered silicon wafers in center
    const waferGeo = new THREE.BoxGeometry(1.45, 0.08, 1.45)
    geometries.push(waferGeo)
    const waferTop = new THREE.Mesh(waferGeo, cyanGlassMat)
    waferTop.position.set(0, 0.44, 0)
    waferTop.rotation.y = Math.PI * 0.25
    root.add(waferTop)
    registerFloat(waferTop, 0.5, 0.06)

    const waferBottom = new THREE.Mesh(waferGeo, ivoryMat)
    waferBottom.position.set(0, -0.44, 0)
    waferBottom.rotation.y = Math.PI * 0.25
    root.add(waferBottom)
    registerFloat(waferBottom, 3.6, 0.06)

    // Central glowing neural/compute core
    const coreGeo = new THREE.IcosahedronGeometry(0.56, 1)
    const coreShellGeo = new THREE.IcosahedronGeometry(0.84, 1)
    geometries.push(coreGeo, coreShellGeo)

    const coreMesh = new THREE.Mesh(coreGeo, cobaltMat)
    const coreShell = new THREE.Mesh(coreShellGeo, wireMat)
    root.add(coreMesh)
    root.add(coreShell)

    // Orbital circuit ring
    const ringGeo = new THREE.TorusGeometry(2.35, 0.018, 12, 96)
    geometries.push(ringGeo)
    const ring1 = new THREE.Mesh(ringGeo, cyanGlassMat)
    ring1.rotation.set(Math.PI * 0.38, Math.PI * 0.14, 0)
    root.add(ring1)

    const ring2 = new THREE.Mesh(ringGeo, lavenderNodeMat)
    ring2.scale.setScalar(0.82)
    ring2.rotation.set(-Math.PI * 0.32, Math.PI * 0.42, 0.2)
    root.add(ring2)

    // Orbiting neural / compute nodes + dynamic connection lines
    const nodeGeo = new THREE.SphereGeometry(0.09, 16, 16)
    geometries.push(nodeGeo)

    interface OrbitNode {
      mesh: THREE.Mesh
      radius: number
      speed: number
      angle: number
      yAmp: number
      inclination: number
    }
    const orbitNodes: OrbitNode[] = []
    for (let i = 0; i < 10; i++) {
      const mat = i % 3 === 0 ? cyanGlassMat : i % 3 === 1 ? lavenderNodeMat : cobaltMat
      const mesh = new THREE.Mesh(nodeGeo, mat)
      root.add(mesh)
      orbitNodes.push({
        mesh,
        radius: 1.7 + (i % 3) * 0.55,
        speed: (0.28 + (i % 4) * 0.09) * (i % 2 === 0 ? 1 : -1),
        angle: (i / 10) * Math.PI * 2,
        yAmp: 0.45 + (i % 3) * 0.28,
        inclination: (i - 4.5) * 0.16,
      })
    }

    // Dynamic line segments connecting nodes to core and neighbors
    const maxSegments = 20
    const linePositions = new Float32Array(maxSegments * 2 * 3)
    const lineGeo = new THREE.BufferGeometry()
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3))
    geometries.push(lineGeo)
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.42,
    })
    materials.push(lineMat)
    const connections = new THREE.LineSegments(lineGeo, lineMat)
    root.add(connections)

    // Floating background particles
    const particleCount = 130
    const pPositions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 11
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 7.5
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1
    }
    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3))
    geometries.push(particleGeo)
    const particleMat = new THREE.PointsMaterial({
      color: 0x93c5fd,
      size: 0.045,
      transparent: true,
      opacity: 0.55,
    })
    materials.push(particleMat)
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // Pointer & Drag interaction state
    let pointerX = 0
    let pointerY = 0
    let dragActive = false
    let prevClientX = 0
    let prevClientY = 0
    let manualYaw = -0.24
    let manualPitch = 0.14
    let currentYaw = manualYaw
    let currentPitch = manualPitch

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0) {
        pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2
        pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2
      }
      if (dragActive) {
        const dx = e.clientX - prevClientX
        const dy = e.clientY - prevClientY
        manualYaw += dx * 0.008
        manualPitch = Math.max(-0.85, Math.min(0.85, manualPitch + dy * 0.006))
        prevClientX = e.clientX
        prevClientY = e.clientY
      }
    }

    const onPointerDown = (e: PointerEvent) => {
      dragActive = true
      prevClientX = e.clientX
      prevClientY = e.clientY
    }

    const onPointerUp = () => {
      dragActive = false
    }

    container.addEventListener('pointermove', onPointerMove, { passive: true })
    container.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointerup', onPointerUp)

    let resizeRaf = 0
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry || !renderer) return
      const w = Math.round(entry.contentRect.width)
      const h = Math.round(entry.contentRect.height)
      if (w > 0 && h > 0) {
        window.cancelAnimationFrame(resizeRaf)
        resizeRaf = window.requestAnimationFrame(() => {
          if (!renderer) return
          camera.aspect = w / h
          camera.updateProjectionMatrix()
          renderer.setSize(w, h, false)
          renderer.render(scene, camera)
        })
      }
    })
    resizeObserver.observe(container)

    const clock = new THREE.Clock()

    const animate = () => {
      frameId = window.requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      const scrollOffset = scrollRef.current * 0.9
      const targetYaw = manualYaw + pointerX * 0.34 + t * 0.08 + scrollOffset * 0.45
      const targetPitch = manualPitch + pointerY * 0.2

      currentYaw += (targetYaw - currentYaw) * 0.06
      currentPitch += (targetPitch - currentPitch) * 0.06

      root.rotation.y = currentYaw
      root.rotation.x = currentPitch
      root.position.y = Math.sin(t * 0.8) * 0.08 - scrollOffset * 0.35

      coreMesh.rotation.y = t * 0.45
      coreMesh.rotation.x = t * 0.25
      coreShell.rotation.y = -t * 0.32
      coreShell.rotation.z = t * 0.2
      const pulse = 1 + Math.sin(t * 2.2) * 0.04
      coreShell.scale.setScalar(pulse)

      ring1.rotation.z = t * 0.12
      ring2.rotation.z = -t * 0.16

      for (const block of floatingBlocks) {
        block.mesh.position.y = block.basePos.y + Math.sin(t * 1.15 + block.phase) * block.amp
      }

      // Update orbit nodes and connection segments
      let segIdx = 0
      for (let i = 0; i < orbitNodes.length; i++) {
        const node = orbitNodes[i]
        const a = node.angle + t * node.speed
        const x = Math.cos(a) * node.radius
        const z = Math.sin(a) * node.radius
        const y = Math.sin(a * 1.5 + node.inclination) * node.yAmp
        node.mesh.position.set(x, y, z)

        // Connect to center
        if (segIdx < maxSegments) {
          linePositions[segIdx * 6 + 0] = 0
          linePositions[segIdx * 6 + 1] = 0
          linePositions[segIdx * 6 + 2] = 0
          linePositions[segIdx * 6 + 3] = x
          linePositions[segIdx * 6 + 4] = y
          linePositions[segIdx * 6 + 5] = z
          segIdx++
        }

        // Connect adjacent node
        if (i < orbitNodes.length - 1 && segIdx < maxSegments) {
          const next = orbitNodes[i + 1].mesh.position
          linePositions[segIdx * 6 + 0] = x
          linePositions[segIdx * 6 + 1] = y
          linePositions[segIdx * 6 + 2] = z
          linePositions[segIdx * 6 + 3] = next.x
          linePositions[segIdx * 6 + 4] = next.y
          linePositions[segIdx * 6 + 5] = next.z
          segIdx++
        }
      }

      lineGeo.setDrawRange(0, segIdx * 2)
      lineGeo.attributes.position.needsUpdate = true

      particles.rotation.y = t * 0.03 + pointerX * 0.05
      particles.rotation.x = pointerY * 0.04

      renderer?.render(scene, camera)
    }

    animate()

    return () => {
      window.cancelAnimationFrame(frameId)
      window.cancelAnimationFrame(resizeRaf)
      resizeObserver.disconnect()
      container.removeEventListener('pointermove', onPointerMove)
      container.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerUp)

      geometries.forEach((g) => g.dispose())
      materials.forEach((m) => m.dispose())
      if (renderer) {
        renderer.dispose()
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement)
        }
      }
    }
  }, [reducedMotion])

  if (reducedMotion || webglFailed) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#0B0E17]">
        <img
          src="/images/hero-architecture.webp"
          alt="3D architectural sculpture representing hardware, software, and AI"
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0E17]/70 via-transparent to-transparent" />
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      data-cursor="ORBIT 3D"
      className="relative h-full w-full cursor-grab overflow-hidden bg-[radial-gradient(circle_at_60%_35%,rgba(37,99,235,0.22),rgba(11,14,23,0.96)_68%)] active:cursor-grabbing"
    />
  )
}
