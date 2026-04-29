'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function AntigravityBackground() {
    const containerRef = useRef<HTMLDivElement>(null)
    const mouseRef = useRef({ x: -1000, y: -1000 })
    const targetMouseRef = useRef({ x: -1000, y: -1000 })

    useEffect(() => {
        if (!containerRef.current) return

        // Scene setup
        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
        camera.position.z = 50  // Optimized distance

        const renderer = new THREE.WebGLRenderer({
            antialias: false,  // Disabled for performance
            alpha: true,
            powerPreference: 'high-performance'
        })
        renderer.setSize(window.innerWidth, window.innerHeight)
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))  // Reduced for performance
        renderer.setClearColor(0x000000, 0)
        containerRef.current.appendChild(renderer.domElement)

        // Grid particle configuration - denser grid
        const gridSpacing = 2.5
        const gridWidth = Math.ceil(140 / gridSpacing)  // ~56 particles wide
        const gridHeight = Math.ceil(100 / gridSpacing) // ~40 particles tall
        const particleCount = gridWidth * gridHeight    // ~2000+ total

        const particles = new THREE.BufferGeometry()
        const positions = new Float32Array(particleCount * 3)
        const originalPositions = new Float32Array(particleCount * 3)
        const sizes = new Float32Array(particleCount)
        const alphas = new Float32Array(particleCount)

        // Create particles in a grid pattern
        let index = 0
        for (let i = 0; i < gridWidth; i++) {
            for (let j = 0; j < gridHeight; j++) {
                const i3 = index * 3

                // Grid positions centered
                positions[i3] = (i - gridWidth / 2) * gridSpacing
                positions[i3 + 1] = (j - gridHeight / 2) * gridSpacing
                positions[i3 + 2] = 0

                // Store original positions
                originalPositions[i3] = positions[i3]
                originalPositions[i3 + 1] = positions[i3 + 1]
                originalPositions[i3 + 2] = positions[i3 + 2]

                // Uniform small size for grid dots
                sizes[index] = 1.0
                alphas[index] = 0.15  // Lower base opacity, cursor glow makes them visible

                index++
            }
        }

        particles.setAttribute('position', new THREE.BufferAttribute(positions, 3))
        particles.setAttribute('size', new THREE.BufferAttribute(sizes, 1))
        particles.setAttribute('alpha', new THREE.BufferAttribute(alphas, 1))

        // Custom shader for platinum/cream colored particles
        const particleMaterial = new THREE.ShaderMaterial({
            uniforms: {
                mousePosition: { value: new THREE.Vector2(-1000, -1000) },
                time: { value: 0 },
            },
            vertexShader: `
        attribute float size;
        attribute float alpha;
        varying float vAlpha;
        varying float vBrightness;
        uniform vec2 mousePosition;
        uniform float time;
        
        void main() {
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          
          // Calculate distance from mouse in screen space
          vec2 screenPos = (projectionMatrix * mvPosition).xy;
          float dist = length(screenPos - mousePosition);
          
          // ENHANCED: Wider radius and much stronger brightness near cursor
          vBrightness = smoothstep(2.5, 0.0, dist) * 3.0;
          
          // ENHANCED: Larger size increase near mouse (more visible particles)
          float sizeMultiplier = 1.0 + vBrightness * 1.0;
          
          gl_PointSize = size * sizeMultiplier * (200.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
          
          // ENHANCED: Higher alpha increase near mouse for stronger glow
          vAlpha = alpha + vBrightness * 0.5;
        }
      `,
            fragmentShader: `
        varying float vAlpha;
        varying float vBrightness;
        
        void main() {
          // Soft circular particle with premium falloff
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          
          // Smoother gaussian-like falloff
          float alpha = smoothstep(0.5, 0.0, dist) * vAlpha;
          
          // Pure platinum/silver colors (#e5e5ea family)
          vec3 baseColor = vec3(0.898, 0.898, 0.918); // #e5e5ea - platinum
          vec3 glowColor = vec3(0.961, 0.961, 0.969); // #f5f5f7 - platinum bright
          
          vec3 color = mix(baseColor, glowColor, vBrightness);
          
          gl_FragColor = vec4(color, alpha);
        }
      `,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
        })

        const particleSystem = new THREE.Points(particles, particleMaterial)
        scene.add(particleSystem)

        // Mouse tracking
        const handleMouseMove = (e: MouseEvent) => {
            // Convert to normalized device coordinates
            targetMouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
            targetMouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1
        }

        const handleMouseLeave = () => {
            targetMouseRef.current.x = -1000
            targetMouseRef.current.y = -1000
        }

        // Resize
        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight
            camera.updateProjectionMatrix()
            renderer.setSize(window.innerWidth, window.innerHeight)
        }

        window.addEventListener('mousemove', handleMouseMove)
        document.body.addEventListener('mouseleave', handleMouseLeave)
        window.addEventListener('resize', handleResize)

        // Animation
        let animationId: number
        const animate = () => {
            animationId = requestAnimationFrame(animate)

            // Smooth mouse following
            mouseRef.current.x += (targetMouseRef.current.x - mouseRef.current.x) * 0.08
            mouseRef.current.y += (targetMouseRef.current.y - mouseRef.current.y) * 0.08

            // Update shader uniforms
            particleMaterial.uniforms.mousePosition.value.set(mouseRef.current.x, mouseRef.current.y)
            particleMaterial.uniforms.time.value += 0.01

            // Update particle positions - push away from mouse
            const positionAttr = particles.getAttribute('position') as THREE.BufferAttribute
            const posArray = positionAttr.array as Float32Array

            for (let i = 0; i < particleCount; i++) {
                const i3 = i * 3

                // Convert mouse to world coordinates
                const mouseWorldX = mouseRef.current.x * 60
                const mouseWorldY = mouseRef.current.y * 40

                // Distance from mouse
                const dx = posArray[i3] - mouseWorldX
                const dy = posArray[i3 + 1] - mouseWorldY
                const dist = Math.sqrt(dx * dx + dy * dy)

                // Push particles away from mouse
                const pushRadius = 15
                if (dist < pushRadius && dist > 0) {
                    const force = (pushRadius - dist) / pushRadius
                    const angle = Math.atan2(dy, dx)
                    posArray[i3] += Math.cos(angle) * force * 0.8
                    posArray[i3 + 1] += Math.sin(angle) * force * 0.8
                }

                // Smooth return to original position
                posArray[i3] += (originalPositions[i3] - posArray[i3]) * 0.05
                posArray[i3 + 1] += (originalPositions[i3 + 1] - posArray[i3 + 1]) * 0.05
                posArray[i3 + 2] += (originalPositions[i3 + 2] - posArray[i3 + 2]) * 0.05
            }

            positionAttr.needsUpdate = true

            renderer.render(scene, camera)
        }

        animate()

        // Cleanup
        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
            document.body.removeEventListener('mouseleave', handleMouseLeave)
            window.removeEventListener('resize', handleResize)
            cancelAnimationFrame(animationId)
            if (containerRef.current && renderer.domElement) {
                containerRef.current.removeChild(renderer.domElement)
            }
            renderer.dispose()
            particles.dispose()
            particleMaterial.dispose()
        }
    }, [])

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-0 pointer-events-none"
        />
    )
}
