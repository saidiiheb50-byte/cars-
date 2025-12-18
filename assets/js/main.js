/*=============== INTRO LOADER ===============*/
(function() {
  const introLoader = document.getElementById('intro-loader');
  const body = document.getElementById('body');

  if (introLoader && body) {
    // Add intro-active class to body immediately
    body.classList.add('intro-active');

    // Remove intro loader after animation completes (4 seconds to see full animation)
    setTimeout(() => {
      introLoader.classList.add('fade-out');
      body.classList.remove('intro-active');
      body.classList.add('intro-complete');
      
      // Remove intro loader from DOM after fade out
      setTimeout(() => {
        introLoader.style.display = 'none';
      }, 1000);
    }, 4000); // Show intro for 4 seconds to see full animation
  }
})();

/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/* Show menu */
if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu')
    })
}

/* Hide menu */
if(navClose){
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu')
    })
}




/*=============== POPULAR SWIPER ===============*/
let swiperPopular = new Swiper('.popular__container', {
    loop: true,
    spaceBetween: 24,
    slidesPerView: "auto",
    grabCursor: true,

    pagination: {
      el: ".swiper-pagination",
      dynamicBullets: true,
    },
    breakpoints: {
        768: {
          slidesPerView: 3,
        },
        1024: {
          spaceBetween: 48,
        },
      },
});

/*=============== MIXITUP FILTER FEATURED ===============*/
let mixerFeatured = mixitup('.featured__content, .content', {
    selectors: {
        target: '.featured__card'
    },
    animation: {
        duration: 300
    }
});

/* Link active featured */ 
const linkFeatured = document.querySelectorAll('.featured__item')

function activeFeatured(){
    linkFeatured.forEach(l=> l.classList.remove('active-featured'))
    this.classList.add('active-featured')
}
linkFeatured.forEach(l=> l.addEventListener('click', activeFeatured))

/*=============== SHOW SCROLL UP ===============*/ 
function scrollUp(){
    const scrollUp = document.getElementById('scroll-up');
    // When the scroll is higher than 350 viewport height, add the show-scroll class to the a tag with the scroll-top class
    if(this.scrollY >= 350) scrollUp.classList.add('show-scroll'); else scrollUp.classList.remove('show-scroll')
  }
if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('scroll', scrollUp);
}


/*=============== SCROLL REVEAL ANIMATION ===============*/
// REMOVED - ScrollReveal was causing errors
// Version: 2.0 - Cache bust: 2025-01-27

/*=============== 3D VIEWER ===============*/
(function() {
  // ============================================
  // 3D GLB MODEL CONFIGURATION
  // ============================================
  // 
  // HOW TO ADD 3D MODELS:
  // 1. Place your GLB file in the project folder
  // 2. Add the file path below (relative to project root)
  // 
  // EXAMPLE:
  // 'gas4.png': '3D.glb',  // Uses 3D.glb file in project root
  //
  // If path is empty, it will use 2D image rotation (current behavior)
  // ============================================
  
  // Sketchfab 3D Model URLs
  // Format: Use the Sketchfab model URL or embed URL
  // Example: https://sketchfab.com/models/2017-lamborghini-aventador-s-lp-740-4-c2ca558099b040ff970012300e100b75
  const sketchfabModels = {
    'gas10.png': 'https://sketchfab.com/3d-models/ferrari-laferrari-gt2psx-style-241749eb690e4c1b9f110870c06c2deb', // Ferrari Laferrari
    'gas4.png': 'https://sketchfab.com/3d-models/2017-lamborghini-aventador-s-lp-740-4-c2ca558099b040ff970012300e100b75',  // Lamborghini Aventador S LP 740-4
    'gas5.png': 'https://sketchfab.com/3d-models/lamborghini-centenario-lp-770-4-revamp-79f8331c3ac94de58c47ee20c7cf53eb',  // Lamborghini Centenario LP 770-4
    'gas11.png': 'https://sketchfab.com/3d-models/mclaren-720s-spider-2019-18fd957b4a734e53b9edd4d6cbf7c112', // McLaren 720s spider
    'gas8.png': 'https://sketchfab.com/3d-models/mercedes-amg-gt3-gt-series-speciale-d66c775e7ea944d584000fe2940b2176',  // Mercedes AMG GT SPECIAL
    'hybrid1.png': 'https://sketchfab.com/3d-models/2015-bmw-i8-16a133ad9a0644e6a6ed834fdab962e8', // BMW I8
    'gas7.png': 'https://sketchfab.com/3d-models/mercedes-benz-amg-gt-coupe-2024-9170e14ee194466ea32f63027e539d6c',  // Mercedes AMG GT 63E
    'gas3.png': 'https://sketchfab.com/3d-models/2019-chevrolet-corvette-c8-stingray-790c40ccff6843eab0b7b4bd18421ff8',  // Chevrolet Corvette
    'gas2.png': 'https://sketchfab.com/3d-models/2013-audi-r8-v10-spyder-f8c8506921d048a1b6d3fb803405c33d',  // Audi R8 Spyder V10
  };
  
  // GLB 3D Model paths (fallback for local GLB files)
  const glbModels = {
    'gas10.png': '', // Ferrari Laferrari
    'gas4.png': '',  // Lamborghini Aventador S LP 740-4 (using Spline instead)
    'gas5.png': '',  // Lamborghini Centenario LP 770-4
    'gas11.png': '', // McLaren 720s spider
    'gas8.png': '',  // Mercedes AMG GT SPECIAL
    'hybrid1.png': '', // BMW I8
    'gas7.png': '',  // Mercedes AMG GT 63E
    'gas3.png': '',  // Chevrolet Corvette
    'gas2.png': '',  // Audi R8 Spyder V10
  };

  // Wait for DOM to be ready
  function init3DViewer() {
    const viewer3D = document.getElementById('viewer-3d');
    const viewer3DImage = document.getElementById('viewer-3d-image');
    const viewer3DImageContainer = document.getElementById('viewer-3d-image-container');
    const viewer3DGlbContainer = document.getElementById('viewer-3d-glb-container');
    const viewer3DSketchfabContainer = document.getElementById('viewer-3d-spline-container'); // Reusing container for Sketchfab
    const viewer3DClose = document.getElementById('viewer-3d-close');
    const viewer3DHint = document.getElementById('viewer-3d-hint');
    
    if (!viewer3D || !viewer3DImage || !viewer3DImageContainer) {
      console.error('3D Viewer elements not found');
      return;
    }
    
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let currentRotationX = 0;
    let currentRotationY = 0;
    let currentScale = 1;
    let lastTouchDistance = 0;
    
    // Three.js variables
    let scene, camera, renderer, model, controls;
    let isRotating = false;
    let mouseX = 0, mouseY = 0;
    let targetRotationX = 0, targetRotationY = 0;

    // Open 3D viewer
    function openViewer(imgSrc, useSketchfab = false, sketchfabUrl = '', useGlb = false, glbPath = '') {
      console.log('=== OPENING VIEWER ===');
      console.log('Image:', imgSrc);
      console.log('Use Sketchfab:', useSketchfab, 'URL:', sketchfabUrl);
      console.log('Use GLB:', useGlb, 'Path:', glbPath);
      
      // Show modal full screen
      viewer3D.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      viewer3D.classList.add('active');
      
      // Reset rotation and scale
      currentRotationX = 0;
      currentRotationY = 0;
      currentScale = 1;
      targetRotationX = 0;
      targetRotationY = 0;
      
      if (useSketchfab && sketchfabUrl && sketchfabUrl.trim() !== '') {
        console.log('✅ Using Sketchfab viewer');
        // Show Spline viewer, hide others
        viewer3DImageContainer.style.display = 'none';
        viewer3DGlbContainer.style.display = 'none';
        viewer3DSketchfabContainer.style.display = 'flex';
        viewer3DSketchfabContainer.style.visibility = 'visible';
        viewer3DSketchfabContainer.style.opacity = '1';
        viewer3DHint.textContent = 'Interactive 3D Model • Click and drag to rotate • Scroll to zoom';
        viewer3DHint.style.color = 'rgba(255, 215, 0, 0.9)';
        
        console.log('📦 Sketchfab container display:', viewer3DSketchfabContainer.style.display);
        console.log('📦 Sketchfab container visibility:', viewer3DSketchfabContainer.style.visibility);
        
        // Load Sketchfab model
        loadSketchfabModel(sketchfabUrl);
      } else if (useGlb && glbPath && glbPath.trim() !== '') {
        // Show GLB viewer, hide image
        viewer3DImageContainer.style.display = 'none';
        viewer3DSketchfabContainer.style.display = 'none';
        viewer3DGlbContainer.style.display = 'flex';
        viewer3DHint.textContent = 'Interactive 3D Model • Click and drag to rotate • Scroll to zoom';
        viewer3DHint.style.color = 'rgba(255, 215, 0, 0.9)';
        
        // Load GLB model
        loadGlbModel(glbPath);
      } else {
        // Show 2D image, hide 3D
        viewer3DGlbContainer.style.display = 'none';
        viewer3DSketchfabContainer.style.display = 'none';
        viewer3DImageContainer.style.display = 'flex';
        viewer3DImage.src = imgSrc;
        viewer3DHint.textContent = 'Click and drag to rotate • Scroll to zoom';
        viewer3DHint.style.color = 'rgba(255, 255, 255, 0.7)';
        
        // Wait for image to load
        viewer3DImage.onload = () => {
          updateTransform();
        };
        updateTransform();
        
        // Clean up Three.js scene
        if (renderer) {
          cleanupThreeJS();
        }
        
        // Clean up Sketchfab viewer
        if (viewer3DSketchfabContainer) {
          viewer3DSketchfabContainer.innerHTML = '';
        }
      }
    }
    
    // Load Sketchfab 3D model
    function loadSketchfabModel(sketchfabUrl) {
      console.log('🎨 Loading Sketchfab model:', sketchfabUrl);
      console.log('📦 Sketchfab container:', viewer3DSketchfabContainer);
      
      if (!viewer3DSketchfabContainer) {
        console.error('❌ Sketchfab container not found!');
        return;
      }
      
      // Convert Sketchfab URL to embed format
      // Sketchfab URLs: https://sketchfab.com/3d-models/model-name-model-id
      // Embed format: https://sketchfab.com/models/model-id/embed
      let embedUrl = sketchfabUrl;
      
      console.log('🔗 Original URL:', embedUrl);
      
      // If it's already an embed URL, use it as is
      if (embedUrl.includes('/embed')) {
        console.log('✅ URL is already an embed URL');
      } else {
        // Extract the model ID (UUID) from the URL
        // Format: .../3d-models/name-uuid or .../models/uuid
        let modelId = null;
        
        if (embedUrl.includes('/3d-models/')) {
          // Extract everything after /3d-models/
          const pathMatch = embedUrl.match(/3d-models\/([^\/\?]+)/);
          if (pathMatch) {
            const fullPath = pathMatch[1];
            // The model ID is typically the UUID at the end (32 hex chars)
            // Try to extract UUID pattern: 32 hex characters
            const uuidMatch = fullPath.match(/([a-f0-9]{32})$/i);
            if (uuidMatch) {
              modelId = uuidMatch[1];
              console.log('✅ Extracted model ID (UUID):', modelId);
            } else {
              // If no UUID pattern, use the full path
              modelId = fullPath;
              console.log('⚠️ Using full path as model ID:', modelId);
            }
          }
        } else if (embedUrl.includes('/models/')) {
          // Already in /models/ format, just extract the ID
          const pathMatch = embedUrl.match(/models\/([^\/\?]+)/);
          if (pathMatch) {
            modelId = pathMatch[1];
          }
        }
        
        if (modelId) {
          // Add autostart parameter to make the model start automatically
          embedUrl = `https://sketchfab.com/models/${modelId}/embed?autostart=1`;
          console.log('🔗 Converted to embed URL:', embedUrl);
        } else {
          console.error('❌ Could not extract model ID from URL:', embedUrl);
          viewer3DSketchfabContainer.innerHTML = '<div class="model-error"><p>Could not parse Sketchfab URL</p><p>Please check the URL format</p></div>';
          return;
        }
      }
      
      console.log('🔗 Final embed URL:', embedUrl);
      
      // Create iframe for Sketchfab embed (no loading message - loads directly)
      // Clear container first
      viewer3DSketchfabContainer.innerHTML = '';
      
      const iframe = document.createElement('iframe');
      // Optimize for fast loading - add all parameters at once
      const params = new URLSearchParams();
      
      // Get existing params if any
      const urlParts = embedUrl.split('?');
      if (urlParts.length > 1) {
        const existingParams = new URLSearchParams(urlParts[1]);
        existingParams.forEach((value, key) => params.set(key, value));
      }
      
      // Fast loading and autostart
      params.set('autostart', '1');
      params.set('preload', '1');
      
      // Hide ALL Sketchfab UI elements
      params.set('ui_controls', '0');
      params.set('ui_infos', '0');
      params.set('ui_watermark', '0');
      params.set('ui_stop', '0');
      params.set('ui_annotations', '0');
      params.set('ui_help', '0');
      params.set('ui_fullscreen', '0');
      params.set('ui_settings', '0');
      params.set('ui_inspector', '0');
      
      // Build final URL
      embedUrl = urlParts[0] + '?' + params.toString();
      iframe.src = embedUrl;
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.border = 'none';
      iframe.style.borderRadius = '10px';
      iframe.allow = 'autoplay; fullscreen; xr-spatial-tracking';
      iframe.setAttribute('allowfullscreen', 'true');
      iframe.setAttribute('mozallowfullscreen', 'true');
      iframe.setAttribute('webkitallowfullscreen', 'true');
      iframe.style.backgroundColor = 'transparent';
      
      iframe.addEventListener('load', () => {
        console.log('✅ Sketchfab model loaded successfully!');
      });
      
      iframe.addEventListener('error', (e) => {
        console.error('❌ Sketchfab model error:', e);
        viewer3DSketchfabContainer.innerHTML = '<div class="model-error"><p>Failed to load 3D model</p><p>Please check the URL</p></div>';
      });
      
      // Add iframe directly (no loading message)
      viewer3DSketchfabContainer.appendChild(iframe);
      console.log('✅ Sketchfab iframe created and added to container');
    }
    
    // Load GLB 3D model with Three.js
    function loadGlbModel(glbPath) {
      console.log('Loading GLB model from:', glbPath);
      
      // No loading message - load directly
      viewer3DGlbContainer.innerHTML = '';
      
      // Clean up existing scene
      if (renderer) {
        cleanupThreeJS();
      }
      
      // Wait for Three.js to be ready
      if (typeof THREE === 'undefined') {
        console.error('Three.js not loaded');
        viewer3DGlbContainer.innerHTML = '<div class="model-error"><p>Three.js library not loaded</p><p>Please refresh the page</p></div>';
        return;
      }
      
      // Create canvas if it doesn't exist
      let canvas = document.getElementById('glb-canvas');
      if (!canvas) {
        canvas = document.createElement('canvas');
        canvas.id = 'glb-canvas';
        viewer3DGlbContainer.innerHTML = '';
        viewer3DGlbContainer.appendChild(canvas);
      }
      
      console.log('Three.js loaded, canvas created');
      
      // Wait a moment for container to be visible
      setTimeout(() => {
        const width = viewer3DGlbContainer.clientWidth || 800;
        const height = viewer3DGlbContainer.clientHeight || 600;
        
        // Initialize Three.js scene
        scene = new THREE.Scene();
        scene.background = new THREE.Color(0x000000);
        
        // Camera
        camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
        camera.position.set(0, 0, 5);
        
        // Renderer
        renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(window.devicePixelRatio);
        
        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 5, 5);
        scene.add(directionalLight);
        
        // Load GLB model
        loadModelFile(glbPath);
      }, 100);
    }
    
    function loadModelFile(glbPath) {
      
      // Load GLB model
      let loader;
      try {
        if (typeof THREE !== 'undefined' && THREE.GLTFLoader) {
          loader = new THREE.GLTFLoader();
        } else if (typeof GLTFLoader !== 'undefined') {
          loader = new GLTFLoader();
        } else {
          // Try to load GLTFLoader dynamically
          console.warn('GLTFLoader not found, trying to load...');
          const script = document.createElement('script');
          script.src = 'https://threejs.org/examples/js/loaders/GLTFLoader.js';
          script.onload = () => {
            loader = new THREE.GLTFLoader();
            loadModelFile(glbPath);
          };
          script.onerror = () => {
            viewer3DGlbContainer.innerHTML = '<div class="model-error"><p>Failed to load GLTFLoader</p><p>Please refresh the page</p></div>';
          };
          document.head.appendChild(script);
          return;
        }
        console.log('GLTFLoader initialized');
      } catch (e) {
        console.error('Error initializing GLTFLoader:', e);
        viewer3DGlbContainer.innerHTML = '<div class="model-error"><p>GLTFLoader error</p><p>' + e.message + '</p></div>';
        return;
      }
      
      loader.load(
        glbPath,
        (gltf) => {
          console.log('GLB file loaded successfully');
          model = gltf.scene;
          
          // Center and scale model
          const box = new THREE.Box3().setFromObject(model);
          const center = box.getCenter(new THREE.Vector3());
          const size = box.getSize(new THREE.Vector3());
          const maxDim = Math.max(size.x, size.y, size.z);
          const scale = 3 / maxDim;
          
          model.scale.multiplyScalar(scale);
          model.position.sub(center.multiplyScalar(scale));
          
          scene.add(model);
          
          // Start animation loop
          animate();
          
          console.log('GLB model added to scene:', glbPath);
        },
        (progress) => {
          if (progress.lengthComputable) {
            const percent = (progress.loaded / progress.total * 100).toFixed(0);
            console.log('Loading progress:', percent + '%');
          }
        },
        (error) => {
          console.error('Error loading GLB model:', error);
          viewer3DGlbContainer.innerHTML = '<div class="model-error"><p>Failed to load 3D model</p><p>Error: ' + error.message + '</p><p>File: ' + glbPath + '</p></div>';
        }
      );
      
      // Mouse controls
      setupMouseControls();
    }
    
    // Setup mouse controls for 3D model
    function setupMouseControls() {
      const canvas = document.getElementById('glb-canvas');
      if (!canvas) return;
      
      canvas.addEventListener('mousedown', (e) => {
        isRotating = true;
        mouseX = e.clientX;
        mouseY = e.clientY;
        canvas.style.cursor = 'grabbing';
      });
      
      canvas.addEventListener('mousemove', (e) => {
        if (!isRotating) return;
        
        const deltaX = e.clientX - mouseX;
        const deltaY = e.clientY - mouseY;
        
        targetRotationY += deltaX * 0.01;
        targetRotationX += deltaY * 0.01;
        
        mouseX = e.clientX;
        mouseY = e.clientY;
      });
      
      canvas.addEventListener('mouseup', () => {
        isRotating = false;
        canvas.style.cursor = 'grab';
      });
      
      canvas.addEventListener('mouseleave', () => {
        isRotating = false;
        canvas.style.cursor = 'grab';
      });
      
      canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        const delta = e.deltaY * 0.001;
        camera.position.z = Math.max(2, Math.min(10, camera.position.z + delta));
      });
      
      canvas.style.cursor = 'grab';
    }
    
    // Animation loop
    function animate() {
      requestAnimationFrame(animate);
      
      if (model) {
        // Smooth rotation
        model.rotation.y += (targetRotationY - model.rotation.y) * 0.1;
        model.rotation.x += (targetRotationX - model.rotation.x) * 0.1;
      }
      
      if (renderer && scene && camera) {
        // Handle window resize
        if (viewer3DGlbContainer && viewer3DGlbContainer.clientWidth > 0) {
          const width = viewer3DGlbContainer.clientWidth;
          const height = viewer3DGlbContainer.clientHeight;
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height);
        }
        renderer.render(scene, camera);
      }
    }
    
    // Cleanup Three.js
    function cleanupThreeJS() {
      if (renderer) {
        renderer.dispose();
        renderer = null;
      }
      if (scene) {
        while(scene.children.length > 0) {
          scene.remove(scene.children[0]);
        }
        scene = null;
      }
      model = null;
      camera = null;
    }

    // Close 3D viewer
    function closeViewer() {
      viewer3D.classList.remove('active');
      setTimeout(() => {
        viewer3D.style.display = 'none';
        // Clean up Three.js scene
        if (renderer) {
          cleanupThreeJS();
        }
        // Clean up Sketchfab viewer
        if (viewer3DSketchfabContainer) {
          viewer3DSketchfabContainer.innerHTML = '';
        }
        viewer3DGlbContainer.innerHTML = '';
      }, 300);
      document.body.style.overflow = '';
    }

    // Update transform
    function updateTransform() {
    viewer3DImage.style.transform = `
      perspective(2000px) 
      rotateX(${currentRotationX}deg) 
      rotateY(${currentRotationY}deg) 
      scale(${currentScale})
    `;
    }

    // Mouse events
    viewer3DImageContainer.addEventListener('mousedown', (e) => {
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      viewer3DImageContainer.style.cursor = 'grabbing';
    });

    document.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      
      const deltaX = e.clientX - startX;
      const deltaY = e.clientY - startY;
      
      currentRotationY += deltaX * 0.5;
      currentRotationX -= deltaY * 0.5;
      
      // Limit vertical rotation
      currentRotationX = Math.max(-90, Math.min(90, currentRotationX));
      
      updateTransform();
      
      startX = e.clientX;
      startY = e.clientY;
    });

    document.addEventListener('mouseup', () => {
      isDragging = false;
      viewer3DImageContainer.style.cursor = 'grab';
    });

    // Mouse wheel zoom
    viewer3DImageContainer.addEventListener('wheel', (e) => {
      e.preventDefault();
      const delta = e.deltaY * -0.001;
      currentScale = Math.max(0.5, Math.min(3, currentScale + delta));
      updateTransform();
    });

    // Touch events for mobile
    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartRotationX = 0;
    let touchStartRotationY = 0;

    viewer3DImageContainer.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchStartRotationX = currentRotationX;
        touchStartRotationY = currentRotationY;
      } else if (e.touches.length === 2) {
        const touch1 = e.touches[0];
        const touch2 = e.touches[1];
        lastTouchDistance = Math.hypot(
          touch2.clientX - touch1.clientX,
          touch2.clientY - touch1.clientY
        );
      }
    });

    viewer3DImageContainer.addEventListener('touchmove', (e) => {
      e.preventDefault();
      if (e.touches.length === 1) {
        const deltaX = e.touches[0].clientX - touchStartX;
        const deltaY = e.touches[0].clientY - touchStartY;
        
        currentRotationY = touchStartRotationY + deltaX * 0.5;
        currentRotationX = Math.max(-90, Math.min(90, touchStartRotationX - deltaY * 0.5));
        
        updateTransform();
      } else if (e.touches.length === 2) {
        const touch1 = e.touches[0];
        const touch2 = e.touches[1];
        const distance = Math.hypot(
          touch2.clientX - touch1.clientX,
          touch2.clientY - touch1.clientY
        );
        
        if (lastTouchDistance > 0) {
          const scaleChange = distance / lastTouchDistance;
          currentScale = Math.max(0.5, Math.min(3, currentScale * scaleChange));
          updateTransform();
        }
        
        lastTouchDistance = distance;
      }
    });

    // Use event delegation on the featured content container
    const featuredContent = document.querySelector('.featured__content');
    if (featuredContent) {
      console.log('✅ Featured content found, adding click listener');
      console.log('Sketchfab models configured:', sketchfabModels);
      featuredContent.addEventListener('click', function(e) {
        console.log('🖱️ Click detected on:', e.target);
        const img = e.target.closest('.featured__img');
        if (img) {
          const src = img.getAttribute('src');
          console.log('🖼️ Image clicked, src:', src);
          // Only open for car images (not wheels)
          if (src && (src.includes('gas') || src.includes('hybrid') || src.includes('home'))) {
            e.preventDefault();
            e.stopPropagation();
            
            // Extract image filename
            const imageFilename = src.split('/').pop();
            console.log('📝 Image filename:', imageFilename);
            
            // Check if there's a Sketchfab model for this image (priority)
            const sketchfabUrl = sketchfabModels[imageFilename];
            console.log('🔍 Sketchfab URL found:', sketchfabUrl);
            
            // Check if there's a GLB model for this image (fallback)
            const glbPath = glbModels[imageFilename];
            console.log('🔍 GLB path found:', glbPath);
            
            if (sketchfabUrl && sketchfabUrl.trim() !== '' && sketchfabUrl.startsWith('http')) {
              console.log('🚀 Opening Sketchfab 3D viewer for:', imageFilename);
              console.log('🔗 Sketchfab URL:', sketchfabUrl);
              openViewer(src, true, sketchfabUrl, false, '');
            } else if (glbPath && glbPath.trim() !== '') {
              console.log('🚀 Opening GLB 3D viewer for:', imageFilename);
              openViewer(src, false, '', true, glbPath);
            } else {
              console.log('🚀 Opening 2D image viewer for:', imageFilename);
              openViewer(src, false, '', false, '');
            }
          } else {
            console.log('⚠️ Not a car image, ignoring');
          }
        } else {
          console.log('⚠️ Click was not on an image');
        }
      });
    } else {
      console.error('❌ Featured content container not found!');
    }

    // Close button
    if (viewer3DClose) {
      viewer3DClose.addEventListener('click', closeViewer);
    }

    // Close on overlay click
    viewer3D.addEventListener('click', (e) => {
      if (e.target === viewer3D || e.target.classList.contains('viewer-3d__overlay')) {
        closeViewer();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && viewer3D.classList.contains('active')) {
        closeViewer();
      }
    });
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init3DViewer);
  } else {
    init3DViewer();
  }
})();