const { createApp, ref, watch, onMounted } = Vue;

createApp({
    setup() {
        // Vue reactive data
        const rotationSpeed = ref(0.5);
        const cubeSize = ref(1.0);
        const wireframeOpacity = ref(0.3);
        const selectedColor = ref('blue');
        const autoRotate = ref(true);
        const showWireframe = ref(true);
        const serverIP = ref('118.196.46.184');
        
        const colors = [
            { name: 'blue', value: '#0072ff' },
            { name: 'green', value: '#00ff88' },
            { name: 'red', value: '#ff4757' },
            { name: 'purple', value: '#9c27b0' },
            { name: 'orange', value: '#ff9800' },
            { name: 'cyan', value: '#00bcd4' }
        ];
        
        // Three.js variables
        let scene, camera, renderer, controls;
        let cube, wireframe;
        let clock = new THREE.Clock();
        
        // Color mapping
        const colorMap = {
            blue: 0x0072ff,
            green: 0x00ff88,
            red: 0xff4757,
            purple: 0x9c27b0,
            orange: 0xff9800,
            cyan: 0x00bcd4
        };
        
        function selectColor(colorName) {
            selectedColor.value = colorName;
            if (cube) {
                cube.material.color.setHex(colorMap[colorName]);
            }
        }
        
        function toggleAutoRotation() {
            autoRotate.value = !autoRotate.value;
        }
        
        function toggleWireframe() {
            showWireframe.value = !showWireframe.value;
            if (wireframe) {
                wireframe.visible = showWireframe.value;
            }
        }
        
        function resetCamera() {
            if (controls) {
                controls.reset();
            }
        }
        
        // Initialize Three.js scene
        function initThreeJS() {
            // Create scene
            scene = new THREE.Scene();
            scene.background = new THREE.Color(0x000000);
            
            // Add ambient light
            const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
            scene.add(ambientLight);
            
            // Add directional light
            const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
            directionalLight.position.set(5, 10, 7);
            scene.add(directionalLight);
            
            // Create camera
            camera = new THREE.PerspectiveCamera(
                75,
                window.innerWidth / window.innerHeight,
                0.1,
                1000
            );
            camera.position.z = 5;
            
            // Create renderer
            renderer = new THREE.WebGLRenderer({ antialias: true });
            renderer.setSize(
                document.getElementById('threeCanvas').offsetWidth,
                document.getElementById('threeCanvas').offsetHeight
            );
            renderer.shadowMap.enabled = true;
            document.getElementById('threeCanvas').appendChild(renderer.domElement);
            
            // Add OrbitControls
            controls = new THREE.OrbitControls(camera, renderer.domElement);
            controls.enableDamping = true;
            controls.dampingFactor = 0.05;
            controls.enableZoom = true;
            controls.autoRotate = autoRotate.value;
            controls.autoRotateSpeed = rotationSpeed.value * 2;
            
            // Create cube
            createCube();
            
            // Handle window resize
            window.addEventListener('resize', onWindowResize);
        }
        
        function createCube() {
            // Remove existing cube if any
            if (cube) {
                scene.remove(cube);
                if (wireframe) {
                    scene.remove(wireframe);
                }
            }
            
            // Create cube geometry with current size
            const geometry = new THREE.BoxGeometry(
                cubeSize.value,
                cubeSize.value,
                cubeSize.value
            );
            
            // Create cube material
            const material = new THREE.MeshPhongMaterial({
                color: colorMap[selectedColor.value],
                shininess: 100,
                specular: 0x222222
            });
            
            // Create cube mesh
            cube = new THREE.Mesh(geometry, material);
            cube.castShadow = true;
            cube.receiveShadow = true;
            scene.add(cube);
            
            // Create wireframe
            const wireframeGeometry = new THREE.WireframeGeometry(geometry);
            const wireframeMaterial = new THREE.LineBasicMaterial({
                color: 0xffffff,
                transparent: true,
                opacity: wireframeOpacity.value
            });
            wireframe = new THREE.LineSegments(wireframeGeometry, wireframeMaterial);
            wireframe.visible = showWireframe.value;
            scene.add(wireframe);
        }
        
        function onWindowResize() {
            const canvas = document.getElementById('threeCanvas');
            camera.aspect = canvas.offsetWidth / canvas.offsetHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
        }
        
        // Animation loop
        function animate() {
            requestAnimationFrame(animate);
            
            const delta = clock.getDelta();
            
            // Update controls
            controls.autoRotate = autoRotate.value;
            controls.autoRotateSpeed = rotationSpeed.value * 2;
            controls.update();
            
            // Manual rotation if auto rotation is off
            if (!autoRotate.value) {
                cube.rotation.x += rotationSpeed.value * delta * 0.5;
                cube.rotation.y += rotationSpeed.value * delta;
                
                if (wireframe) {
                    wireframe.rotation.x = cube.rotation.x;
                    wireframe.rotation.y = cube.rotation.y;
                }
            }
            
            // Update wireframe opacity
            if (wireframe) {
                wireframe.material.opacity = wireframeOpacity.value;
            }
            
            renderer.render(scene, camera);
        }
        
        // Watch for changes in reactive properties
        watch(cubeSize, (newSize) => {
            createCube();
        });
        
        watch(wireframeOpacity, (newOpacity) => {
            if (wireframe) {
                wireframe.material.opacity = newOpacity;
            }
        });
        
        watch(showWireframe, (newValue) => {
            if (wireframe) {
                wireframe.visible = newValue;
            }
        });
        
        // Initialize when component is mounted
        onMounted(() => {
            initThreeJS();
            animate();
        });
        
        return {
            rotationSpeed,
            cubeSize,
            wireframeOpacity,
            selectedColor,
            autoRotate,
            showWireframe,
            serverIP,
            colors,
            selectColor,
            toggleAutoRotation,
            toggleWireframe,
            resetCamera
        };
    }
}).mount('#app');