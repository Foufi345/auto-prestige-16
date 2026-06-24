<template>
  <canvas ref="canvasRef" class="absolute inset-0 w-full h-full" />
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import gsap from 'gsap'

const canvasRef = ref(null)
let renderer = null
let animFrameId = null

onMounted(() => {
  const canvas = canvasRef.value
  const scene = new THREE.Scene()

  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000)
  camera.position.set(4, 1.5, 6)
  camera.lookAt(0, 0, 0)

  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.outputColorSpace = THREE.SRGBColorSpace

  // Lights
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.4)
  scene.add(ambientLight)

  const spotLight = new THREE.SpotLight(0xC9A84C, 3)
  spotLight.position.set(5, 8, 5)
  spotLight.castShadow = true
  scene.add(spotLight)

  const rimLight = new THREE.DirectionalLight(0xC0162A, 1.2)
  rimLight.position.set(-5, 2, -5)
  scene.add(rimLight)

  // Particles
  const count = 600
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    positions[i * 3 + 0] = (Math.random() - 0.5) * 24
    positions[i * 3 + 1] = (Math.random() - 0.5) * 16
    positions[i * 3 + 2] = (Math.random() - 0.5) * 16
  }
  const particlesGeo = new THREE.BufferGeometry()
  particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const particlesMat = new THREE.PointsMaterial({
    color: 0xC9A84C,
    size: 0.03,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.7,
  })
  const particles = new THREE.Points(particlesGeo, particlesMat)
  scene.add(particles)

  // Load car model
  const loader = new GLTFLoader()
  loader.load(
    '/models/car.glb',
    (gltf) => {
      const car = gltf.scene
      car.position.set(12, -0.5, 0)
      car.scale.set(1, 1, 1)
      scene.add(car)

      gsap.to(car.position, {
        x: 0,
        duration: 1.8,
        ease: 'power3.out',
        delay: 0.8,
      })

      gsap.to(car.rotation, {
        y: Math.PI * 2,
        duration: 22,
        repeat: -1,
        ease: 'none',
        delay: 2.6,
      })
    },
    undefined,
    (error) => {
      console.warn('Car model not loaded — place car.glb in /public/models/', error)
    }
  )

  // Animation loop
  const animate = () => {
    animFrameId = requestAnimationFrame(animate)
    particles.rotation.y += 0.0003
    renderer.render(scene, camera)
  }
  animate()

  // Resize handler
  const onResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth, window.innerHeight)
  }
  window.addEventListener('resize', onResize)

  onUnmounted(() => {
    window.removeEventListener('resize', onResize)
    cancelAnimationFrame(animFrameId)
    renderer.dispose()
  })
})
</script>
