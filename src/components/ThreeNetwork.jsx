import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeNetwork() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch {
      return undefined;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 30);
    camera.position.set(0, 0, 5.3);
    const root = new THREE.Group();
    scene.add(root);
    const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(1.52, 2), new THREE.MeshBasicMaterial({ color: '#247db7', wireframe: true, transparent: true, opacity: 0.23 }));
    root.add(shell);

    const points = Array.from({ length: 42 }, (_, i) => {
      const phi = Math.acos(-1 + (2 * i) / 42);
      const theta = Math.sqrt(42 * Math.PI) * phi;
      return new THREE.Vector3(1.48 * Math.cos(theta) * Math.sin(phi), 1.48 * Math.sin(theta) * Math.sin(phi), 1.48 * Math.cos(phi));
    });
    const vertices = [];
    points.forEach((point, i) => points.slice(i + 1).forEach(other => { if (point.distanceTo(other) < 0.76) vertices.push(...point.toArray(), ...other.toArray()); }));
    const linesGeometry = new THREE.BufferGeometry();
    linesGeometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    root.add(new THREE.LineSegments(linesGeometry, new THREE.LineBasicMaterial({ color: '#248fda', transparent: true, opacity: 0.25 })));

    const dotsGeometry = new THREE.BufferGeometry().setFromPoints(points);
    root.add(new THREE.Points(dotsGeometry, new THREE.PointsMaterial({ color: '#61c6ff', size: 0.045, sizeAttenuation: true, transparent: true, opacity: 0.9 })));
    const core = new THREE.Mesh(new THREE.SphereGeometry(1.29, 28, 28), new THREE.MeshBasicMaterial({ color: '#071624', transparent: true, opacity: 0.88 }));
    root.add(core);
    const innerGrid = new THREE.Mesh(new THREE.IcosahedronGeometry(1.32, 1), new THREE.MeshBasicMaterial({ color: '#399cda', wireframe: true, transparent: true, opacity: 0.15 }));
    root.add(innerGrid);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    host.appendChild(renderer.domElement);
    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    const pointer = { x: 0, y: 0 };
    const onPointerMove = event => {
      const bounds = host.getBoundingClientRect();
      pointer.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.28;
      pointer.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.16;
    };
    const onPointerLeave = () => { pointer.x = 0; pointer.y = 0; };
    host.addEventListener('pointermove', onPointerMove);
    host.addEventListener('pointerleave', onPointerLeave);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clock = new THREE.Clock();
    let frameId;
    const render = () => {
      frameId = requestAnimationFrame(render);
      const elapsed = clock.getElapsedTime();
      if (!reducedMotion) root.rotation.y += 0.0012;
      root.rotation.y += (pointer.x - root.rotation.y * 0.06) * 0.012;
      root.rotation.x += (-pointer.y - root.rotation.x * 0.06) * 0.012;
      shell.rotation.y = elapsed * 0.035;
      innerGrid.rotation.y = -elapsed * 0.055;
      renderer.render(scene, camera);
    };
    render();

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerleave', onPointerLeave);
      scene.traverse(object => {
        object.geometry?.dispose();
        if (Array.isArray(object.material)) object.material.forEach(material => material.dispose());
        else object.material?.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="three-network" ref={hostRef}><NetworkFallback/></div>;
}

function NetworkFallback() {
  return <div className="network-orbit" aria-hidden="true"><div className="network-ring ring-a"/><div className="network-ring ring-b"/><div className="network-core"><span/><span/><span/></div><i className="network-node n1"/><i className="network-node n2"/><i className="network-node n3"/><i className="network-node n4"/><i className="network-node n5"/></div>;
}
