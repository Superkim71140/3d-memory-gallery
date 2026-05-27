/**
 * ============================================================================
 * 🌟 3D MEMORY MATRIX - PREMIUM COMMERCIAL TEMPLATE 🌟
 * ============================================================================
 * Welcome! This script powers the 3D gallery and animations. 
 * We've made it extremely easy for you to customize this template.
 * Follow the "CHANGE HERE" comments below to add your own content.
 */

// ----------------------------------------------------------------------------
// 1. CHANGE HERE: YOUR IMAGE CAPTIONS & DETAILS
// ----------------------------------------------------------------------------
const captions = [
    { title: 'My Everything', date: 'Always', desc: 'ทุกๆ วันที่มีเธอ คือวันที่ดีที่สุดของเรา' },
    { title: 'Endless Love', date: 'Forever', desc: 'A million times over, I will always choose you.' },
    { title: 'Safe Place', date: 'Our Time', desc: 'ที่ที่ชอบที่สุด คือที่ที่มีเธออยู่ข้างๆ' },
    { title: 'Perfect Match', date: 'Better Together', desc: 'ไม่ว่าโลกจะหมุนไปทางไหน แค่มีเธอก็พอแล้ว' },
    { title: 'Stolen Smiles', date: 'Happy Days', desc: 'You make my heart smile in a way no one else can.' },
    { title: 'Our Chronicles', date: 'Unforgettable', desc: 'บันทึกความทรงจำดีๆ ที่เราเขียนมันขึ้นมาด้วยกัน' },
    { title: 'Soulmate', date: 'Destiny', desc: 'ขอบคุณที่เกิดมาเป็นความสุขให้กันและกันนะ' }
];

// ----------------------------------------------------------------------------
// 2. CHANGE HERE: YOUR IMAGES
// ----------------------------------------------------------------------------
// Place your images in the 'images' folder and list their filenames below.
// You can add as many or as few as you like! The matrix will adapt automatically.
const imageFiles = [
    '00429cf86f821ae8aee91bdd9df36242.jpg',
    '039c917dbcff4038f3f095b4dc5dcc38.jpg',
    '07b81c74af5873013c43336da58edd3b.jpg',
    '07f649b0b3ee7be072a1ec320da63810.jpg',
    '1d8f98e7bd6c5dcd0e1bd9f2f93c8844.jpg',
    '2bf6deb47cdab9ec4d9c2e5335dcf78b.jpg',
    '2c8238d6b9e172205ad4b3ae7aa6f351.jpg',
    '339eaba9daa8dee3227376b5c01e80d8.jpg',
    '34b0866c5dd9dc7adce7fd1694ce5ac2.jpg',
    '35479140556184f434b2086b04dd7fa6.jpg',
    '3654df0eb4e1d2a7a935015c8a6c0c1a.jpg',
    '3bcb4fc828cb21d5fabb543f7fc434f8.jpg',
    '42cd6e3c4b75af8dbe37cefb5dfedda5.jpg',
    '43b1584f553267316ac5f8e6e1459a53.jpg',
    '4bf86dfc4ef8417f172e14d32a33b1bc.jpg',
    '4e353a353559f7bb52be8b460c0f1db9.jpg',
    '6651f4b78571bec3dcbb9796be9e2787.jpg',
    '6fd316b23d64e15f86f9679fc74987b5.jpg',
    '78d022b7300d61e4d2b976f8f533c3cf.jpg',
    '85ffa09f227fffb725bf0e8e2290beb4.jpg',
    '86e977c564d8e9a10343c1805ed5be91.jpg',
    '8d1eeee93bac5c896a10432f2c18d3fb.jpg',
    'a5f05fb7901585415f1150c684407ed9.jpg',
    'a8a184577dcecdf41547b293b9fa8e04.jpg',
    'aafd0cf37cebd2279a8b8c107259a30d.jpg',
    'ab9a95c159490f9dccf620a3fc7f1883.jpg',
    'abdbab9ada278fa2282c4b7cd57fc5f1.jpg',
    'b2094bb96324e5fb411cfa74ba1a0901.jpg',
    'b83576f7fa9efdfb9f3090a0014c5122.jpg',
    'bb3beb8119b1f208802f949c94126a40.jpg',
    'bdffea20b14b302195c40e101a820683.jpg',
    'bfa816b3ee92aaf05637ceb7fbb3d626.jpg',
    'c1d4f6faecc8f3e2becf1572a007a690.jpg',
    'c552b42c9565e61db80567895b58f86b.jpg',
    'cb1f362db85ada0be721621e75c83616.jpg',
    'cc315670737a0302951a86112acc18d8.jpg',
    'd1b822a067c521499910001afe8af168.jpg',
    'df2d3dacf25cb3641e4c1a7e476cd103.jpg',
    'e3cf579d505dff1df190d527a726b913.jpg',
    'e4589a4a742ba097539374a4368b6997.jpg',
    'f117d3732c3f9224764cf398fd3f7405.jpg'
];

// Generate structured array mapping files to cycled quotes and sequential coordinates
const memoryData = imageFiles.map((filename, index) => {
    const caption = captions[index % captions.length];
    return {
        url: `./images/${filename}`, // 👈 CHANGE HERE: Update folder path if needed
        title: caption.title,
        date: caption.date,
        desc: caption.desc,
        col: (index % 18) + 1,
        row: Math.floor(index / 18) + 1
    };
});

let camera, scene, renderer;
let controls;
const objects = [];
const targets = { table: [], sphere: [], helix: [], grid: [], heart: [] };

let isAutoSpinning = false;
let isPlayingBgm = false;

init();
animate();

function init() {
    // Camera Settings
    camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 1, 10000);
    camera.position.z = 2800;

    scene = new THREE.Scene();

    // Populate Cards
    for (let i = 0; i < memoryData.length; i++) {
        const data = memoryData[i];

        // Build HTML Elements
        const element = document.createElement('div');
        element.className = 'element';
        
        // Hide initially for Cinematic Fade-in
        element.style.opacity = 0;

        const inner = document.createElement('div');
        inner.className = 'element-inner';
        inner.style.backgroundImage = `url('${data.url}')`;
        inner.style.setProperty('--delay', `${Math.random() * -10}s`);

        const overlay = document.createElement('div');
        overlay.className = 'element-overlay';

        const titleDiv = document.createElement('div');
        titleDiv.className = 'title';
        titleDiv.textContent = data.title;
        overlay.appendChild(titleDiv);

        const dateDiv = document.createElement('div');
        dateDiv.className = 'date';
        dateDiv.textContent = data.date;
        overlay.appendChild(dateDiv);

        inner.appendChild(overlay);
        element.appendChild(inner);

        // Instantiate CSS3DObject
        const objectCSS = new THREE.CSS3DObject(element);
        
        // --------------------------------------------------------------------
        // INITIAL CINEMATIC STATE: Scattered in Z-axis far away
        // --------------------------------------------------------------------
        objectCSS.position.x = Math.random() * 4000 - 2000;
        objectCSS.position.y = Math.random() * 4000 - 2000;
        objectCSS.position.z = Math.random() * 8000 - 4000;
        
        scene.add(objectCSS);
        objects.push(objectCSS);

        // Bind interactive modal click events
        element.addEventListener('click', () => {
            openMemoryModal(data);
        });

        // 1. TABLE layout calculation
        const objectTable = new THREE.Object3D();
        objectTable.position.x = (data.col * 165) - 1560;
        objectTable.position.y = - (data.row * 210) + 320;
        targets.table.push(objectTable);
    }

    const totalElements = objects.length;

    // 2. SPHERE layout calculation (Golden spiral distribution)
    for (let i = 0; i < totalElements; i++) {
        const phi = Math.acos(-1 + (2 * i) / totalElements);
        const theta = Math.sqrt(totalElements * Math.PI) * phi;

        const objectSphere = new THREE.Object3D();
        objectSphere.position.setFromSphericalCoords(800, phi, theta);

        // Align coordinates to look outwards from the center
        const vector = new THREE.Vector3();
        vector.copy(objectSphere.position).multiplyScalar(2);
        objectSphere.lookAt(vector);

        targets.sphere.push(objectSphere);
    }

    // 3. HELIX layout calculation
    for (let i = 0; i < totalElements; i++) {
        const theta = i * 0.22 + Math.PI; 
        const y = - (i * 12) + 260;

        const objectHelix = new THREE.Object3D();
        objectHelix.position.setFromCylindricalCoords(900, theta, y);

        const vector = new THREE.Vector3();
        vector.x = objectHelix.position.x * 2;
        vector.y = objectHelix.position.y;
        vector.z = objectHelix.position.z * 2;
        objectHelix.lookAt(vector);

        targets.helix.push(objectHelix);
    }

    // 4. GRID layout calculation (5 columns x 4 rows x depth grid)
    for (let i = 0; i < totalElements; i++) {
        const colIndex = i % 5;
        const rowIndex = Math.floor(i / 5) % 4;
        const layerIndex = Math.floor(i / 20);

        const objectGrid = new THREE.Object3D();
        objectGrid.position.x = (colIndex * 380) - 760;
        objectGrid.position.y = - (rowIndex * 380) + 600;
        objectGrid.position.z = (layerIndex * 800) - 400;

        targets.grid.push(objectGrid);
    }

    // 5. HEART layout calculation (Volumetric mathematical 3D heart shape)
    for (let i = 0; i < totalElements; i++) {
        const t = -Math.PI + (i / (totalElements - 1)) * 2 * Math.PI;

        const objectHeart = new THREE.Object3D();
        
        objectHeart.position.x = 16 * Math.pow(Math.sin(t), 3) * 60;
        objectHeart.position.y = (13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t)) * 60;
        objectHeart.position.z = (Math.random() * 200 - 100);
        objectHeart.rotation.set(0, 0, 0);

        targets.heart.push(objectHeart);
    }

    // CSS3D Renderer Setup
    renderer = new THREE.CSS3DRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.getElementById('container').appendChild(renderer.domElement);

    // Trackball Controls Setup
    controls = new THREE.TrackballControls(camera, renderer.domElement);
    controls.rotateSpeed = 0.55;
    controls.minDistance = 400;
    controls.maxDistance = 5000;
    controls.addEventListener('change', render);

    // Bind layout menu click listeners
    setupButtonListener('table', targets.table);
    setupButtonListener('sphere', targets.sphere);
    setupButtonListener('helix', targets.helix);
    setupButtonListener('grid', targets.grid);
    setupButtonListener('heart', targets.heart);

    // Setup Auto-Spin Controls
    document.getElementById('auto-spin').addEventListener('click', () => {
        const btn = document.getElementById('auto-spin');
        isAutoSpinning = !isAutoSpinning;
        if (isAutoSpinning) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
            scene.rotation.y = 0; // Reset scene rotation
        }
    });

    // Setup BGM Audio Controls
    const bgm = document.getElementById('bgm');
    const musicContainer = document.getElementById('music-container');
    const musicBtn = document.getElementById('music-btn');
    const statusText = musicContainer.querySelector('.status-indicator');
    
    musicBtn.addEventListener('click', () => {
        if (isPlayingBgm) {
            bgm.pause();
            musicContainer.classList.remove('playing');
            statusText.textContent = 'PAUSED';
        } else {
            bgm.play().catch(e => {
                console.log("Audio play blocked by browser permissions until direct interaction.");
            });
            musicContainer.classList.add('playing');
            statusText.textContent = 'PLAYING';
        }
        isPlayingBgm = !isPlayingBgm;
    });

    // Setup Modal Close listeners
    document.getElementById('modal-close').addEventListener('click', closeMemoryModal);
    
    // Close modal if user clicks outside of modal container
    document.getElementById('memory-modal').addEventListener('click', (e) => {
        if (e.target.id === 'memory-modal') {
            closeMemoryModal();
        }
    });
    
    // ------------------------------------------------------------------------
    // THEME SWITCHER LOGIC
    // ------------------------------------------------------------------------
    const themeButtons = document.querySelectorAll('.theme-btn');
    themeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class from all
            themeButtons.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            e.target.classList.add('active');
            
            // Set body class to trigger CSS Variable changes
            document.body.className = '';
            document.body.classList.add(e.target.dataset.theme);
        });
    });

    // ------------------------------------------------------------------------
    // GENERATE FLOATING STARDUST BACKGROUND
    // ------------------------------------------------------------------------
    generateStardust();

    // ------------------------------------------------------------------------
    // PREMIUM CINEMATIC INTRO ANIMATION
    // ------------------------------------------------------------------------
    cinematicIntro(targets.table, 3000);

    // Window resizing handler
    window.addEventListener('resize', onWindowResize);
}

function generateStardust() {
    const stardustContainer = document.getElementById('stardust-container');
    const particleCount = 70; // 👈 CHANGE HERE: Number of glowing background orbs

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'stardust';
        
        // Random positioning and sizing
        const size = Math.random() * 4 + 1; // 1px to 5px
        const posX = Math.random() * 100; // 0 to 100vw
        const posY = Math.random() * 100; // 0 to 100vh
        const delay = Math.random() * 10; // seconds
        const duration = Math.random() * 10 + 15; // 15s to 25s

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}vw`;
        particle.style.top = `${posY}vh`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;

        stardustContainer.appendChild(particle);
    }
}

function cinematicIntro(targetsArray, duration) {
    TWEEN.removeAll();
    document.getElementById('table').classList.add('active');

    for (let i = 0; i < objects.length; i++) {
        const object = objects[i];
        const target = targetsArray[i];
        
        // Access the original DOM element we created earlier
        const domElement = object.element;

        // Stagger the start time for a beautiful cascading assembly effect
        const delay = i * 25; 

        // Animate positions with Exponential Out for an elegant swoop
        new TWEEN.Tween(object.position)
            .to({ x: target.position.x, y: target.position.y, z: target.position.z }, duration)
            .easing(TWEEN.Easing.Exponential.Out)
            .delay(delay)
            .start();

        // Animate rotations
        new TWEEN.Tween(object.rotation)
            .to({ x: target.rotation.x, y: target.rotation.y, z: target.rotation.z }, duration)
            .easing(TWEEN.Easing.Exponential.Out)
            .delay(delay)
            .start();

        // Animate opacity using a proxy object to fade in elegantly
        const opacityProxy = { opacity: 0 };
        new TWEEN.Tween(opacityProxy)
            .to({ opacity: 1 }, duration * 0.6) 
            .easing(TWEEN.Easing.Quadratic.Out)
            .delay(delay)
            .onUpdate(() => {
                domElement.style.opacity = opacityProxy.opacity;
            })
            .start();
    }

    // Force continuous renders during transition
    new TWEEN.Tween(this)
        .to({}, duration + (objects.length * 25))
        .onUpdate(render)
        .start();
}

function setupButtonListener(buttonId, targetLayout) {
    const button = document.getElementById(buttonId);
    button.addEventListener('click', () => {
        document.querySelectorAll('#menu button').forEach(btn => {
            if (btn.id !== 'auto-spin') btn.classList.remove('active');
        });
        button.classList.add('active');
        transform(targetLayout, 1500);
    });
}

// Open Detail View Modal
function openMemoryModal(data) {
    const modal = document.getElementById('memory-modal');
    document.getElementById('modal-img').src = data.url;
    document.getElementById('modal-title').textContent = data.title;
    document.getElementById('modal-date').textContent = data.date;
    document.getElementById('modal-desc').textContent = data.desc;

    // Show modal container
    modal.classList.add('active');

    // Disable TrackballControls to prevent rotation/zoom/pan on background scene
    controls.enabled = false;
}

// Close Detail View Modal
function closeMemoryModal() {
    const modal = document.getElementById('memory-modal');
    modal.classList.remove('active');

    // Re-enable TrackballControls
    controls.enabled = true;
}

// Standard Smooth layout transformation using TWEEN.js
function transform(targetsArray, duration) {
    TWEEN.removeAll();

    for (let i = 0; i < objects.length; i++) {
        const object = objects[i];
        const target = targetsArray[i];

        // Animate positions with Cubic.InOut easing for snapping responsiveness
        new TWEEN.Tween(object.position)
            .to({ x: target.position.x, y: target.position.y, z: target.position.z }, Math.random() * duration + duration)
            .easing(TWEEN.Easing.Cubic.InOut)
            .start();

        // Animate rotations
        new TWEEN.Tween(object.rotation)
            .to({ x: target.rotation.x, y: target.rotation.y, z: target.rotation.z }, Math.random() * duration + duration)
            .easing(TWEEN.Easing.Cubic.InOut)
            .start();
    }

    // Force continuous renders during transition
    new TWEEN.Tween(this)
        .to({}, duration * 2)
        .onUpdate(render)
        .start();
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    render();
}

function animate() {
    requestAnimationFrame(animate);
    TWEEN.update();
    controls.update();
    
    // Auto-Spin Logic
    if (isAutoSpinning) {
        scene.rotation.y += 0.002;
        // 👈 BUG FIX: Call render() immediately after rotation so it updates the view visually
        render(); 
    }
}

function render() {
    renderer.render(scene, camera);
}
