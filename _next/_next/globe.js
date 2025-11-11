// globe.js or within a <script> tag

document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('globe-canvas');

    if (!canvas) {
        console.error("Canvas element with ID 'globe-canvas' not found.");
        return;
    }

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(
        75, // Field of view
        window.innerWidth / window.innerHeight, // Aspect ratio
        0.1, // Near clipping plane
        1000 // Far clipping plane
    );
    camera.position.z = 1; // Adjust this to make the sphere appear larger/smaller and fill more space

    // Renderer
    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true, // Allow transparency for the background
        antialias: true // Smooth edges
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    // --- Wireframe Sphere ---
    const sphereGeometry = new THREE.IcosahedronGeometry(1.2, 5); // Radius 1.2, detail 5 for a smoother sphere
    const sphereMaterial = new THREE.MeshBasicMaterial({
        color: 0x008080, // A dark teal/cyan color
        wireframe: true,
        transparent: true,
        opacity: 0.4 // Make it slightly transparent
    });
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    scene.add(sphere);

    // --- Shiny Little Dots (Particles) ---
    const particleCount = 3000;
    const particlesGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    // Generate random positions for particles within a slightly larger sphere
    for (let i = 0; i < particleCount * 3; i += 3) {
        const radius = 1.8; // Particles will be slightly outside the sphere
        const phi = Math.random() * Math.PI * 2; // Azimuthal angle
        const theta = Math.random() * Math.PI; // Polar angle

        positions[i] = radius * Math.sin(theta) * Math.cos(phi); // x
        positions[i + 1] = radius * Math.sin(theta) * Math.sin(phi); // y
        positions[i + 2] = radius * Math.cos(theta); // z
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        color: 0xADD8E6, // Light blue, for a "shiny" look
        size: 0.02, // Small size for dots
        transparent: true,
        opacity: 0.8 // Slightly transparent
    });
    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // --- Animation Loop ---
    const animate = () => {
        requestAnimationFrame(animate);

        // Rotate the sphere
        sphere.rotation.x += 0.0005; // Slower rotation
        sphere.rotation.y += 0.001; // Slower horizontal rotation

        // Rotate the particles (slightly different speed/direction for a more dynamic look)
        particles.rotation.x += 0.0007;
        particles.rotation.y += 0.0008;

        renderer.render(scene, camera);
    };

    // --- Handle Window Resizing ---
    const onWindowResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', onWindowResize);

    // Start the animation
    animate();
});
