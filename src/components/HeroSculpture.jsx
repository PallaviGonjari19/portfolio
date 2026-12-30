import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Custom parametric flowing glass ribbon:
 * A delicate, sculpted smoked-lavender translucent glass strip that curves
 * smoothly like weightless silk suspended in dark studio lighting.
 * - Tapered organic profile (no pretzel knot, no balloon, no orbital wires)
 * - Soft pearl, champagne, muted lavender, and dusty rose reflections
 * - Calm, hypnotic floating motion (50–60% slower than previous spin)
 * - Positioned gently toward the right so left-side typography dominates
 */
function buildFlowingRibbonGeometry(lengthSegs = 220, widthSegs = 22) {
  const geo = new THREE.BufferGeometry();
  const positions = [];
  const uvs = [];
  const indices = [];

  // Smooth open sculptural S-ribbon curve with graceful vertical rise & depth drift
  const points = [];
  const samples = 12;
  for (let i = 0; i <= samples; i++) {
    const t = i / samples; // 0..1
    const u = (t - 0.5) * 2; // -1..1
    const x = Math.sin(t * Math.PI * 1.45 - 0.35) * 1.45 + u * 0.65;
    const y = u * 1.9 + Math.sin(t * Math.PI * 2.0) * 0.28;
    const z = Math.cos(t * Math.PI * 1.6 + 0.5) * 0.62 - Math.sin(t * Math.PI) * 0.22;
    points.push(new THREE.Vector3(x, y, z));
  }
  const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.55);
  const frames = curve.computeFrenetFrames(lengthSegs, false);

  // Subtle ribbon dimensions — thin & refined (no heavy rope thickness)
  const maxWidth = 0.68;
  const maxHalfThickness = 0.026; // ultra-slender glass sheet feel

  // Closed elliptical cross-section loop per segment for realistic curved glass edges
  const ringVerts = widthSegs + 1;
  const normal = new THREE.Vector3();
  const binormal = new THREE.Vector3();
  const pos = new THREE.Vector3();

  for (let i = 0; i <= lengthSegs; i++) {
    const t = i / lengthSegs;
    curve.getPointAt(t, pos);

    // Smoothly taper width & thickness at both ends like fine sculpted silk/glass
    const endTaper = Math.sin(t * Math.PI);
    const w = maxWidth * (0.14 + 0.86 * Math.pow(endTaper, 0.72));
    const h = maxHalfThickness * (0.28 + 0.72 * endTaper);

    // Gentle sculptural twist along the length of the ribbon
    const twist = (t - 0.5) * Math.PI * 1.15 + Math.sin(t * Math.PI * 1.8) * 0.28;
    const ct = Math.cos(twist);
    const st = Math.sin(twist);

    normal.copy(frames.normals[i]).multiplyScalar(ct).addScaledVector(frames.binormals[i], st);
    binormal.copy(frames.normals[i]).multiplyScalar(-st).addScaledVector(frames.binormals[i], ct);

    for (let j = 0; j <= widthSegs; j++) {
      const s = j / widthSegs;
      const theta = s * Math.PI * 2;
      // Slightly flattened glass lens cross-section with a whisper of cup curvature
      const localW = Math.cos(theta) * w;
      const camber = -Math.pow(Math.cos(theta), 2) * 0.055 * endTaper;
      const localH = Math.sin(theta) * h + camber;

      const vx = pos.x + normal.x * localW + binormal.x * localH;
      const vy = pos.y + normal.y * localW + binormal.y * localH;
      const vz = pos.z + normal.z * localW + binormal.z * localH;

      positions.push(vx, vy, vz);
      uvs.push(t, s);
    }
  }

  for (let i = 0; i < lengthSegs; i++) {
    for (let j = 0; j < widthSegs; j++) {
      const a = i * ringVerts + j;
      const b = (i + 1) * ringVerts + j;
      const c = (i + 1) * ringVerts + (j + 1);
      const d = i * ringVerts + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Delicate secondary echo ribbon tucked softly behind for layered glass depth */
function buildSecondaryRibbonGeometry(lengthSegs = 160, widthSegs = 16) {
  const geo = new THREE.BufferGeometry();
  const positions = [];
  const uvs = [];
  const indices = [];

  const points = [];
  const samples = 10;
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const u = (t - 0.5) * 2;
    const x = -Math.sin(t * Math.PI * 1.2 + 0.4) * 1.0 + u * 0.5 + 0.35;
    const y = -u * 1.55 + Math.cos(t * Math.PI * 1.6) * 0.25;
    const z = -0.75 + Math.sin(t * Math.PI * 1.4) * 0.42;
    points.push(new THREE.Vector3(x, y, z));
  }
  const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.55);
  const frames = curve.computeFrenetFrames(lengthSegs, false);

  const maxWidth = 0.34;
  const maxHalfThickness = 0.016;
  const ringVerts = widthSegs + 1;
  const normal = new THREE.Vector3();
  const binormal = new THREE.Vector3();
  const pos = new THREE.Vector3();

  for (let i = 0; i <= lengthSegs; i++) {
    const t = i / lengthSegs;
    curve.getPointAt(t, pos);
    const endTaper = Math.sin(t * Math.PI);
    const w = maxWidth * (0.12 + 0.88 * Math.pow(endTaper, 0.78));
    const h = maxHalfThickness * (0.25 + 0.75 * endTaper);
    const twist = (t - 0.5) * Math.PI * 0.9 - 0.5;
    const ct = Math.cos(twist);
    const st = Math.sin(twist);

    normal.copy(frames.normals[i]).multiplyScalar(ct).addScaledVector(frames.binormals[i], st);
    binormal.copy(frames.normals[i]).multiplyScalar(-st).addScaledVector(frames.binormals[i], ct);

    for (let j = 0; j <= widthSegs; j++) {
      const s = j / widthSegs;
      const theta = s * Math.PI * 2;
      const localW = Math.cos(theta) * w;
      const localH = Math.sin(theta) * h;

      positions.push(
        pos.x + normal.x * localW + binormal.x * localH,
        pos.y + normal.y * localW + binormal.y * localH,
        pos.z + normal.z * localW + binormal.z * localH
      );
      uvs.push(t, s);
    }
  }

  for (let i = 0; i < lengthSegs; i++) {
    for (let j = 0; j < widthSegs; j++) {
      const a = i * ringVerts + j;
      const b = (i + 1) * ringVerts + j;
      const c = (i + 1) * ringVerts + (j + 1);
      const d = i * ringVerts + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export default function HeroSculpture() {
  const hostRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmall = window.innerWidth < 640;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSmall,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmall ? 1.5 : 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      32,
      host.clientWidth / Math.max(host.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, isSmall ? 10.6 : 9.2);

    // Soft studio environment map: pearl, champagne, muted lavender, soft dusty rose
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#0c0b10');

    const envCards = [
      { pos: [6, 5, 5], scale: [7, 5, 1], color: '#f3ece2' },     // Soft pearl-champagne key
      { pos: [-7, 2.5, 4], scale: [8, 6, 1], color: '#9f92cc' },  // Muted smoked lavender fill
      { pos: [4, -5.5, 3], scale: [7, 4, 1], color: '#c49dae' },  // Soft desaturated dusty rose
      { pos: [0, 5, -6], scale: [12, 5, 1], color: '#d7d1de' },   // Soft silver rim
    ];
    const envResources = [];
    envCards.forEach((c) => {
      const g = new THREE.PlaneGeometry(1, 1);
      const m = new THREE.MeshBasicMaterial({ color: c.color, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(g, m);
      mesh.position.set(...c.pos);
      mesh.scale.set(...c.scale);
      mesh.lookAt(0, 0, 0);
      envScene.add(mesh);
      envResources.push(g, m);
    });
    const envRT = pmrem.fromScene(envScene, 0.06);
    scene.environment = envRT.texture;

    // Gentle diffused studio lighting (no harsh specular spikes)
    scene.add(new THREE.AmbientLight('#b9b4c4', 0.48));

    const keyLight = new THREE.DirectionalLight('#f4ece0', 1.35);
    keyLight.position.set(5, 5, 6);
    scene.add(keyLight);

    const lavenderFill = new THREE.DirectionalLight('#a99ad8', 0.95);
    lavenderFill.position.set(-5, 2, 3);
    scene.add(lavenderFill);

    const roseRim = new THREE.PointLight('#cfa1b4', 5.5, 18, 1.8);
    roseRim.position.set(3.5, -2.2, 2.6);
    scene.add(roseRim);

    const silverEdge = new THREE.DirectionalLight('#e2dee8', 0.72);
    silverEdge.position.set(0.5, -3.5, -5);
    scene.add(silverEdge);

    // Sculptural group — scaled down ~28% and shifted right to honor typography hierarchy
    const group = new THREE.Group();
    const applyResponsivePlacement = (w) => {
      if (w < 640) {
        group.position.set(0.35, 0.45, 0);
        group.scale.setScalar(0.68);
      } else if (w < 1080) {
        group.position.set(1.25, 0.12, 0);
        group.scale.setScalar(0.76);
      } else {
        group.position.set(1.95, 0.08, 0);
        group.scale.setScalar(0.82);
      }
    };
    applyResponsivePlacement(host.clientWidth);
    group.rotation.set(0.08, -0.24, -0.28);
    scene.add(group);

    // Primary smoked-lavender translucent glass ribbon
    const ribbonGeo = buildFlowingRibbonGeometry(isSmall ? 130 : 210, isSmall ? 16 : 22);
    const ribbonMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#2c2538'),
      metalness: 0.22,
      roughness: 0.2,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
      iridescence: 0.85,
      iridescenceIOR: 1.32,
      iridescenceThicknessRange: [160, 440],
      clearcoat: 0.68,
      clearcoatRoughness: 0.26,
      sheen: 0.55,
      sheenRoughness: 0.45,
      sheenColor: new THREE.Color('#d8c4cc'),
      reflectivity: 0.82,
      envMapIntensity: 0.92,
      side: THREE.DoubleSide,
    });
    const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
    group.add(ribbonMesh);

    // Subtle secondary translucent glass echo behind the primary ribbon
    const echoGeo = buildSecondaryRibbonGeometry(isSmall ? 100 : 150, isSmall ? 12 : 16);
    const echoMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#393146'),
      metalness: 0.14,
      roughness: 0.28,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
      iridescence: 0.65,
      iridescenceIOR: 1.28,
      iridescenceThicknessRange: [180, 400],
      clearcoat: 0.4,
      clearcoatRoughness: 0.34,
      sheen: 0.4,
      sheenColor: new THREE.Color('#e6d9cc'),
      envMapIntensity: 0.72,
      side: THREE.DoubleSide,
    });
    const echoMesh = new THREE.Mesh(echoGeo, echoMat);
    group.add(echoMesh);

    // Subtle controlled mouse parallax (no aggressive swing)
    const pointer = { tx: 0, ty: 0, x: 0, y: 0 };
    const onPointerMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth;
      const h = Math.max(host.clientHeight, 1);
      camera.aspect = w / h;
      camera.position.z = w < 640 ? 10.6 : 9.2;
      camera.updateProjectionMatrix();
      applyResponsivePlacement(w);
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Pause animation when offscreen
    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(host);

    const clock = new THREE.Clock();
    let rafId = 0;

    const renderFrame = () => {
      rafId = window.requestAnimationFrame(renderFrame);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      pointer.x += (pointer.tx - pointer.x) * 0.025;
      pointer.y += (pointer.ty - pointer.y) * 0.025;

      const s = isReduced ? 0 : 1;

      // Calm, hypnotic organic drift (55% slower, bounded range, zero aggressive spinning)
      ribbonMesh.rotation.y = Math.sin(t * 0.14 * s) * 0.22 + pointer.x * 0.16;
      ribbonMesh.rotation.x = Math.cos(t * 0.11 * s) * 0.1 + pointer.y * 0.1;
      ribbonMesh.rotation.z = Math.sin(t * 0.09 * s) * 0.06;
      ribbonMesh.position.y = Math.sin(t * 0.24 * s) * 0.11;

      echoMesh.rotation.y = -Math.sin(t * 0.12 * s) * 0.16 + pointer.x * 0.09;
      echoMesh.rotation.x = Math.sin(t * 0.1 * s) * 0.08 + pointer.y * 0.06;
      echoMesh.position.y = Math.cos(t * 0.21 * s) * 0.09;

      // Very gentle light breathing
      roseRim.position.y = -2.2 + Math.sin(t * 0.16 * s) * 0.5;

      renderer.render(scene, camera);
    };
    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      ribbonGeo.dispose();
      ribbonMat.dispose();
      echoGeo.dispose();
      echoMat.dispose();
      envResources.forEach((res) => res.dispose());
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div className="hero-sculpture-fallback" aria-hidden="true">
        <div className="hsf-ribbon" />
        <div className="hsf-orb hsf-orb-a" />
        <div className="hsf-orb hsf-orb-b" />
      </div>
    );
  }

  return <div ref={hostRef} className="hero-sculpture-canvas" aria-hidden="true" />;
}
