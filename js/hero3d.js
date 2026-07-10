/* ============================================================
   THE HEARTSPACE — 3D Hero (hero3d.js)
   ------------------------------------------------------------
   A calm, premium 3D scene rendered with Three.js: a soft, warm,
   matte "breathing" orb — like a stone catching the last light —
   drifting on the right of the hero, with a few gentle motes of
   light. Warm and organic, deliberately NOT cosmic.

   Safe by design: if Three.js or WebGL is unavailable the CSS
   gradient behind the canvas simply shows instead. For reduced
   motion we still render one still frame (a 3D image, held).

   Mount point: an element with id="hero-canvas".
   ============================================================ */
(function () {
  "use strict";

  HS.initHero3D = function () {
    var mount = document.getElementById("hero-canvas");
    if (!mount) return;
    if (typeof window.THREE === "undefined") return;            // CDN offline → gradient fallback
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var THREE = window.THREE;
    var W = mount.clientWidth, H = mount.clientHeight;

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch (e) { return; }                                     // no WebGL → bail quietly
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(W, H);
    mount.appendChild(renderer.domElement);

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(42, W / H, 0.1, 100);
    camera.position.z = 6.2;

    /* A group lets us drift the whole composition toward the pointer */
    var group = new THREE.Group();
    scene.add(group);

    /* ---- The soft breathing orb ----
       A smooth sphere given a gentle, organic surface (baked once),
       shaded matte so it reads like warm stone / a rising moon. */
    var geo = new THREE.IcosahedronGeometry(1.9, 24);
    var pos = geo.attributes.position;
    var vec = new THREE.Vector3();
    for (var i = 0; i < pos.count; i++) {
      vec.fromBufferAttribute(pos, i);
      var n = vec.clone().normalize();
      /* layered low-frequency waves → soft organic bumps */
      var bump =
        0.06 * Math.sin(n.x * 3.0 + n.y * 2.0) +
        0.04 * Math.sin(n.y * 4.0 + n.z * 3.0) +
        0.03 * Math.cos(n.z * 5.0 + n.x * 2.0);
      vec.addScaledVector(n, bump);
      pos.setXYZ(i, vec.x, vec.y, vec.z);
    }
    geo.computeVertexNormals();

    var mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#e79a74"),   // warm peach-coral
      roughness: 0.55,
      metalness: 0.06
    });
    var orb = new THREE.Mesh(geo, mat);
    orb.position.set(2.05, 0.15, 0);        // sit to the right, clear of the copy
    group.add(orb);

    /* ---- Lighting: warm key + coral rim + soft green fill ---- */
    var key = new THREE.DirectionalLight("#fff3e2", 2.1);
    key.position.set(-4, 5, 5);
    scene.add(key);
    var rim = new THREE.DirectionalLight("#ef7f5a", 1.6);       // coral rim from the right
    rim.position.set(6, 1, 2);
    scene.add(rim);
    var fill = new THREE.DirectionalLight("#2a917b", 0.7);      // subtle brand-green fill
    fill.position.set(-3, -4, 2);
    scene.add(fill);
    scene.add(new THREE.AmbientLight("#3a5a52", 0.6));

    /* ---- A few soft motes of light drifting ---- */
    var count = 130;
    var pGeo = new THREE.BufferGeometry();
    var arr = new Float32Array(count * 3);
    for (var p = 0; p < count; p++) {
      arr[p * 3]     = (Math.random() - 0.5) * 14;
      arr[p * 3 + 1] = (Math.random() - 0.5) * 9;
      arr[p * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    pGeo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    var particles = new THREE.Points(pGeo, new THREE.PointsMaterial({
      color: new THREE.Color("#f3ddc9"),
      size: 0.05,
      transparent: true,
      opacity: 0.55,
      depthWrite: false
    }));
    group.add(particles);

    /* ---- Pointer parallax ---- */
    var targetX = 0, targetY = 0;
    if (!reduce) {
      window.addEventListener("pointermove", function (e) {
        targetX = (e.clientX / window.innerWidth - 0.5);
        targetY = (e.clientY / window.innerHeight - 0.5);
      });
    }

    var baseScale = 1;
    function render(t) {
      /* gentle breathing + slow turn */
      var breath = 1 + 0.028 * Math.sin(t * 0.6);
      orb.scale.setScalar(baseScale * breath);
      orb.rotation.y = t * 0.08;
      orb.rotation.x = Math.sin(t * 0.15) * 0.08;
      particles.rotation.y = t * 0.015;

      group.position.x += (targetX * 0.6 - group.position.x) * 0.04;
      group.position.y += (-targetY * 0.4 - group.position.y) * 0.04;

      renderer.render(scene, camera);
    }

    if (reduce) { render(0.6); }                                // one held frame
    else {
      var clock = new THREE.Clock();
      var running = true;
      (function loop() {
        if (!running) return;
        requestAnimationFrame(loop);
        render(clock.getElapsedTime());
      })();
      document.addEventListener("visibilitychange", function () {
        running = !document.hidden;
        if (running) loop();
      });
    }

    /* ---- Resize ---- */
    window.addEventListener("resize", function () {
      W = mount.clientWidth; H = mount.clientHeight;
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
      renderer.setSize(W, H);
    });
  };
})();
