import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Play, Pause, RotateCcw, Eye, ZoomIn, ZoomOut } from 'lucide-react';

const CAMERA_PRESETS = {
  overview: {
    label: 'Overview',
    pos: [6.4, 4.1, 6.8],
    target: [0, 1.1, 0],
  },
  backhoe: {
    label: 'Backhoe Arm',
    pos: [-5.8, 3.3, 4.8],
    target: [-2.2, 1.4, 0],
  },
  loader: {
    label: 'Front Loader',
    pos: [5.8, 2.7, 4.4],
    target: [2.2, 1.0, 0],
  },
};

export default function Excavator3DScene() {
  const mountRef = useRef(null);
  const controlsRef = useRef(null);
  const cameraRef = useRef(null);
  const cameraGoalRef = useRef(null);
  const animatingRef = useRef(true);

  const [isAnimating, setIsAnimating] = useState(true);
  const [activePreset, setActivePreset] = useState('overview');
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    animatingRef.current = isAnimating;
  }, [isAnimating]);

  const applyPreset = (key) => {
    const preset = CAMERA_PRESETS[key];
    if (!preset) return;
    setActivePreset(key);
    cameraGoalRef.current = {
      pos: new THREE.Vector3(...preset.pos),
      target: new THREE.Vector3(...preset.target),
    };
  };

  const adjustZoom = (factor) => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;

    const offset = camera.position.clone().sub(controls.target);
    const nextDist = THREE.MathUtils.clamp(offset.length() * factor, 4.2, 12.5);
    offset.setLength(nextDist);
    cameraGoalRef.current = {
      pos: controls.target.clone().add(offset),
      target: controls.target.clone(),
    };
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const isMobile = window.innerWidth < 768;
    const width = container.clientWidth || 600;
    const height = container.clientHeight || 460;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(...CAMERA_PRESETS.overview.pos);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    // Disable mouse-wheel zoom so page scrolling stays 100% smooth over the 3D scene
    controls.enableZoom = false;
    controls.minDistance = 4.2;
    controls.maxDistance = 12.5;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;
    controls.minPolarAngle = 0.25;
    controls.target.set(...CAMERA_PRESETS.overview.target);
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.75;
    // Allow vertical touch scrolling on mobile while keeping horizontal drag smooth
    renderer.domElement.style.touchAction = 'pan-y';
    controlsRef.current = controls;

    // Cancel camera glide when user manually drags
    const onControlStart = () => {
      cameraGoalRef.current = null;
      controls.autoRotate = false;
    };
    controls.addEventListener('start', onControlStart);

    // Lighting setup
    const hemiLight = new THREE.HemisphereLight(0xfef3c7, 0x1e293b, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(8, 12, 7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = isMobile ? 1024 : 2048;
    keyLight.shadow.mapSize.height = isMobile ? 1024 : 2048;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 30;
    keyLight.shadow.camera.left = -7;
    keyLight.shadow.camera.right = 7;
    keyLight.shadow.camera.top = 7;
    keyLight.shadow.camera.bottom = -7;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf59e0b, 1.1);
    rimLight.position.set(-7, 5, -6);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0x38bdf8, 0.6, 16);
    fillLight.position.set(0, 4, -5);
    scene.add(fillLight);

    // Shared Materials
    const jcbYellow = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.34,
      metalness: 0.32,
    });
    const darkSteel = new THREE.MeshStandardMaterial({
      color: 0x181c24,
      roughness: 0.52,
      metalness: 0.65,
    });
    const chromeSteel = new THREE.MeshStandardMaterial({
      color: 0xd1d5db,
      roughness: 0.18,
      metalness: 0.9,
    });
    const tireRubber = new THREE.MeshStandardMaterial({
      color: 0x111317,
      roughness: 0.88,
      metalness: 0.05,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      roughness: 0.12,
      metalness: 0.1,
      transmission: 0.35,
      transparent: true,
      opacity: 0.72,
    });
    const headlightMat = new THREE.MeshStandardMaterial({
      color: 0xfef9c3,
      emissive: 0xfde047,
      emissiveIntensity: 2.2,
    });
    const beaconMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      emissive: 0xf97316,
      emissiveIntensity: 2.5,
    });
    const soilMat = new THREE.MeshStandardMaterial({
      color: 0x6b4c35,
      roughness: 0.95,
      metalness: 0.02,
    });
    const coneMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      roughness: 0.45,
    });

    // Site Ground Platform
    const siteGroup = new THREE.Group();
    scene.add(siteGroup);

    const basePlate = new THREE.Mesh(
      new THREE.CylinderGeometry(4.7, 4.9, 0.28, 48),
      new THREE.MeshStandardMaterial({
        color: 0x141b29,
        roughness: 0.82,
        metalness: 0.18,
      })
    );
    basePlate.position.y = -0.14;
    basePlate.receiveShadow = true;
    siteGroup.add(basePlate);

    // Glowing Amber Perimeter Ring
    const ringGeo = new THREE.RingGeometry(4.52, 4.64, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.55,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = -Math.PI / 2;
    ringMesh.position.y = 0.01;
    siteGroup.add(ringMesh);

    // Excavated Soil Mound near Backhoe
    const moundGroup = new THREE.Group();
    const moundSpecs = [
      [-3.3, 0.22, -0.4, 0.85, 0.45],
      [-3.6, 0.16, 0.45, 0.65, 0.34],
      [-2.8, 0.14, 0.65, 0.55, 0.28],
    ];
    moundSpecs.forEach(([x, y, z, r, h]) => {
      const m = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), soilMat);
      m.scale.set(1.2, h / r, 1.1);
      m.position.set(x, y, z);
      m.castShadow = true;
      m.receiveShadow = true;
      moundGroup.add(m);
    });
    siteGroup.add(moundGroup);

    // Safety Cones on Construction Site
    const addCone = (x, z) => {
      const g = new THREE.Group();
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.05, 0.32), darkSteel);
      base.position.y = 0.025;
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.42, 12), coneMat);
      cone.position.y = 0.24;
      cone.castShadow = true;
      const stripe = new THREE.Mesh(
        new THREE.CylinderGeometry(0.068, 0.088, 0.09, 12),
        chromeSteel
      );
      stripe.position.y = 0.26;
      g.add(base, cone, stripe);
      g.position.set(x, 0, z);
      siteGroup.add(g);
    };
    addCone(3.4, 2.1);
    addCone(3.4, -2.1);
    addCone(-3.4, 2.2);

    // ==========================
    // JCB BACKHOE LOADER MODEL
    // ==========================
    const jcb = new THREE.Group();
    scene.add(jcb);

    const chassis = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.48, 1.38), darkSteel);
    chassis.position.set(0.05, 0.82, 0);
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    jcb.add(chassis);

    const sideStepL = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.34, 0.25), darkSteel);
    sideStepL.position.set(0.15, 0.78, 0.78);
    sideStepL.castShadow = true;
    jcb.add(sideStepL);

    const sideStepR = sideStepL.clone();
    sideStepR.position.z = -0.78;
    jcb.add(sideStepR);

    const hoodMain = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.76, 1.1), jcbYellow);
    hoodMain.position.set(0.85, 1.42, 0);
    hoodMain.castShadow = true;
    jcb.add(hoodMain);

    const grille = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.62, 0.92), darkSteel);
    grille.position.set(1.62, 1.4, 0);
    jcb.add(grille);

    const lightL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.14, 0.2), headlightMat);
    lightL.position.set(1.64, 1.56, 0.36);
    const lightR = lightL.clone();
    lightR.position.z = -0.36;
    jcb.add(lightL, lightR);

    const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.95, 12), darkSteel);
    exhaust.position.set(0.62, 2.15, 0.44);
    exhaust.castShadow = true;
    jcb.add(exhaust);

    const cabBase = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.42, 1.36), jcbYellow);
    cabBase.position.set(-0.48, 1.24, 0);
    cabBase.castShadow = true;
    jcb.add(cabBase);

    const cabGlass = new THREE.Mesh(new THREE.BoxGeometry(1.26, 1.08, 1.24), glassMat);
    cabGlass.position.set(-0.48, 1.98, 0);
    jcb.add(cabGlass);

    const pillarGeo = new THREE.BoxGeometry(0.09, 1.14, 0.09);
    const pillarOffsets = [
      [-1.08, 1.98, 0.6],
      [-1.08, 1.98, -0.6],
      [0.12, 1.98, 0.6],
      [0.12, 1.98, -0.6],
    ];
    pillarOffsets.forEach(([x, y, z]) => {
      const p = new THREE.Mesh(pillarGeo, darkSteel);
      p.position.set(x, y, z);
      p.castShadow = true;
      jcb.add(p);
    });

    const cabRoof = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.14, 1.42), jcbYellow);
    cabRoof.position.set(-0.48, 2.58, 0);
    cabRoof.castShadow = true;
    jcb.add(cabRoof);

    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.55, 0.44), darkSteel);
    seat.position.set(-0.52, 1.78, 0);
    jcb.add(seat);

    const beaconBase = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.06, 16), darkSteel);
    beaconBase.position.set(-0.48, 2.68, 0);
    const beaconLight = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.16, 16), beaconMat);
    beaconLight.position.set(-0.48, 2.78, 0);
    jcb.add(beaconBase, beaconLight);

    const createWheel = (radius, widthVal) => {
      const wGroup = new THREE.Group();
      const tire = new THREE.Mesh(
        new THREE.CylinderGeometry(radius, radius, widthVal, 28),
        tireRubber
      );
      tire.rotation.x = Math.PI / 2;
      tire.castShadow = true;
      tire.receiveShadow = true;

      const rim = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.56, radius * 0.56, widthVal + 0.03, 18),
        jcbYellow
      );
      rim.rotation.x = Math.PI / 2;

      const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.22, radius * 0.22, widthVal + 0.08, 12),
        darkSteel
      );
      hub.rotation.x = Math.PI / 2;

      wGroup.add(tire, rim, hub);
      return wGroup;
    };

    const wheelFL = createWheel(0.56, 0.36);
    wheelFL.position.set(1.12, 0.56, 0.88);
    const wheelFR = createWheel(0.56, 0.36);
    wheelFR.position.set(1.12, 0.56, -0.88);

    const wheelRL = createWheel(0.76, 0.44);
    wheelRL.position.set(-0.78, 0.76, 0.92);
    const wheelRR = createWheel(0.76, 0.44);
    wheelRR.position.set(-0.78, 0.76, -0.92);

    jcb.add(wheelFL, wheelFR, wheelRL, wheelRR);

    // Front Loader Assembly
    const frontArmPivot = new THREE.Group();
    frontArmPivot.position.set(0.35, 1.48, 0);
    jcb.add(frontArmPivot);

    const armGeo = new THREE.BoxGeometry(1.95, 0.16, 0.14);
    const frontArmL = new THREE.Mesh(armGeo, jcbYellow);
    frontArmL.position.set(0.92, -0.22, 0.74);
    frontArmL.rotation.z = -0.26;
    frontArmL.castShadow = true;

    const frontArmR = frontArmL.clone();
    frontArmR.position.z = -0.74;

    const crossBar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.56, 12), darkSteel);
    crossBar.rotation.x = Math.PI / 2;
    crossBar.position.set(1.35, -0.32, 0);

    const fPistonL = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.15, 10), chromeSteel);
    fPistonL.rotation.z = Math.PI / 2 - 0.18;
    fPistonL.position.set(0.85, -0.05, 0.74);
    const fPistonR = fPistonL.clone();
    fPistonR.position.z = -0.74;

    frontArmPivot.add(frontArmL, frontArmR, crossBar, fPistonL, fPistonR);

    const frontBucketPivot = new THREE.Group();
    frontBucketPivot.position.set(1.88, -0.52, 0);
    frontArmPivot.add(frontBucketPivot);

    const fbBack = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.68, 1.88), darkSteel);
    fbBack.position.set(0.08, 0.12, 0);
    fbBack.castShadow = true;

    const fbBottom = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.1, 1.88), darkSteel);
    fbBottom.position.set(0.42, -0.2, 0);
    fbBottom.castShadow = true;

    const fbSideL = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.66, 0.09), jcbYellow);
    fbSideL.position.set(0.4, 0.12, 0.91);
    fbSideL.castShadow = true;
    const fbSideR = fbSideL.clone();
    fbSideR.position.z = -0.91;

    frontBucketPivot.add(fbBack, fbBottom, fbSideL, fbSideR);

    // Rear Backhoe Excavator Arm
    const rearMount = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.66, 1.48), darkSteel);
    rearMount.position.set(-1.55, 0.92, 0);
    rearMount.castShadow = true;
    jcb.add(rearMount);

    const stabL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.85, 0.16), jcbYellow);
    stabL.position.set(-1.58, 0.45, 0.92);
    stabL.rotation.x = -0.35;
    stabL.castShadow = true;
    const stabR = stabL.clone();
    stabR.position.z = -0.92;
    stabR.rotation.x = 0.35;
    jcb.add(stabL, stabR);

    const backhoeSwing = new THREE.Group();
    backhoeSwing.position.set(-1.76, 1.04, 0);
    jcb.add(backhoeSwing);

    const boomPivot = new THREE.Group();
    backhoeSwing.add(boomPivot);

    const boomLower = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.24, 0.24), jcbYellow);
    boomLower.position.set(-0.78, 0.56, 0);
    boomLower.rotation.z = -0.62;
    boomLower.castShadow = true;

    const boomCylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.15, 10), chromeSteel);
    boomCylinder.position.set(-0.48, 0.72, 0);
    boomCylinder.rotation.z = -0.82;

    boomPivot.add(boomLower, boomCylinder);

    const stickPivot = new THREE.Group();
    stickPivot.position.set(-1.46, 1.08, 0);
    boomPivot.add(stickPivot);

    const stickArm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.62, 0.2), darkSteel);
    stickArm.position.set(-0.28, -0.72, 0);
    stickArm.rotation.z = -0.36;
    stickArm.castShadow = true;

    const stickAccent = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.25, 0.23), jcbYellow);
    stickAccent.position.set(-0.28, -0.66, 0);
    stickAccent.rotation.z = -0.36;

    stickPivot.add(stickArm, stickAccent);

    const digBucketPivot = new THREE.Group();
    digBucketPivot.position.set(-0.56, -1.42, 0);
    stickPivot.add(digBucketPivot);

    const dbShell = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.42, 0.46), darkSteel);
    dbShell.position.set(-0.18, -0.14, 0);
    dbShell.castShadow = true;

    const dbTrim = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.49), jcbYellow);
    dbTrim.position.set(-0.14, 0.04, 0);
    digBucketPivot.add(dbShell, dbTrim);

    [-0.16, -0.055, 0.055, 0.16].forEach((tz) => {
      const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.18, 6), chromeSteel);
      tooth.rotation.z = Math.PI / 2;
      tooth.position.set(-0.5, -0.26, tz);
      digBucketPivot.add(tooth);
    });

    const clock = new THREE.Clock();
    let frameId = null;
    let simTime = 0;
    let isInView = true;

    const animate = () => {
      if (!isInView) {
        frameId = null;
        return;
      }
      frameId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);

      if (animatingRef.current) {
        simTime += dt;
        backhoeSwing.rotation.y = Math.sin(simTime * 0.65) * 0.28;
        boomPivot.rotation.z = Math.sin(simTime * 1.15) * 0.14 - 0.05;
        stickPivot.rotation.z = Math.sin(simTime * 1.15 - 0.8) * 0.34;
        digBucketPivot.rotation.z = Math.sin(simTime * 1.15 - 1.4) * 0.48 + 0.15;

        frontArmPivot.rotation.z = Math.sin(simTime * 0.8) * 0.12 + 0.06;
        frontBucketPivot.rotation.z = Math.sin(simTime * 0.8 + 0.6) * 0.18;

        beaconMat.emissiveIntensity = 1.6 + Math.sin(simTime * 8) * 1.1;
      }

      if (cameraGoalRef.current) {
        camera.position.lerp(cameraGoalRef.current.pos, 0.08);
        controls.target.lerp(cameraGoalRef.current.target, 0.08);
        if (
          camera.position.distanceTo(cameraGoalRef.current.pos) < 0.05 &&
          controls.target.distanceTo(cameraGoalRef.current.target) < 0.05
        ) {
          cameraGoalRef.current = null;
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        if (isInView && !frameId) {
          clock.getDelta();
          animate();
        } else if (!isInView && frameId) {
          cancelAnimationFrame(frameId);
          frameId = null;
        }
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglError) {
    return (
      <div className="flex h-[360px] w-full flex-col items-center justify-center rounded-2xl border border-white/10 bg-asphalt-900 p-6 text-center sm:h-[440px]">
        <p className="font-display text-2xl font-bold uppercase tracking-wide text-jcb-400">
          3D Preview Unavailable
        </p>
        <p className="mt-2 max-w-sm text-sm text-slate-400">
          Your browser does not currently support WebGL 3D rendering. All site booking and
          service options remain fully functional.
        </p>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-asphalt-800/90 via-asphalt-900 to-asphalt-950 canvas-glow">
      <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full border border-jcb-400/30 bg-asphalt-950/80 px-3 py-1.5 text-xs font-medium text-jcb-400 backdrop-blur-md">
        <span className="h-2 w-2 animate-pulse rounded-full bg-jcb-400" />
        Interactive 3D JCB — Drag to Rotate
      </div>

      <div
        ref={mountRef}
        className="h-[340px] w-full cursor-grab touch-pan-y active:cursor-grabbing sm:h-[430px] lg:h-[480px]"
        aria-label="Interactive 3D JCB Backhoe Loader Model"
      />

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-asphalt-950/85 px-3 py-2.5 backdrop-blur-md sm:px-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {Object.entries(CAMERA_PRESETS).map(([key, preset]) => (
            <button
              key={key}
              type="button"
              onClick={() => applyPreset(key)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                activePreset === key
                  ? 'bg-jcb-400 text-asphalt-950'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              {preset.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => adjustZoom(0.84)}
            title="Zoom In"
            className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-300 transition hover:border-jcb-400/50 hover:text-jcb-400"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => adjustZoom(1.18)}
            title="Zoom Out"
            className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-300 transition hover:border-jcb-400/50 hover:text-jcb-400"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setIsAnimating((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-jcb-400/50 hover:text-jcb-400"
          >
            {isAnimating ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {isAnimating ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            onClick={() => applyPreset('overview')}
            title="Reset 3D Camera"
            className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-300 transition hover:border-jcb-400/50 hover:text-jcb-400"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
