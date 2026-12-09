"use strict";

window.SO_TALLOW_JAR_VIEWER = (() => {
  const {
    WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, Vector2, Vector3,
    LatheGeometry, PlaneGeometry, TorusGeometry, SphereGeometry, CylinderGeometry, BufferGeometry, Float32BufferAttribute,
    LineLoop, LineBasicMaterial, DoubleSide, Color,
    MeshPhysicalMaterial, MeshStandardMaterial, MeshBasicMaterial, CanvasTexture, SRGBColorSpace,
    DirectionalLight, HemisphereLight, PMREMGenerator, ACESFilmicToneMapping, MathUtils, RoomEnvironment
  } = window.SoTallowThree;

  const STUDIO = {
    targetY: 1.55,
    distance: 6.75,
    fov: 34
  };

  function lathe(profile, material) {
    return new Mesh(new LatheGeometry(profile.map(([r, y]) => new Vector2(r, y)), 96), material);
  }

  function ring(radius, thickness, height, material) {
    const mesh = new Mesh(new TorusGeometry(radius, thickness, 14, 96), material);
    mesh.rotation.x = Math.PI / 2;
    mesh.position.y = height;
    return mesh;
  }

  function rimMaterial() {
    return new MeshPhysicalMaterial({
      color: 0xd8b580, roughness: .18, metalness: .38, envMapIntensity: .76,
      clearcoat: .7, transparent: true, opacity: .61, depthWrite: false
    });
  }

  function makeGlass() {
    const glass = new MeshPhysicalMaterial({
      color: 0xffe5b5, roughness: .12, metalness: .16, envMapIntensity: 1.4,
      clearcoat: 1, clearcoatRoughness: .11, transparent: true, opacity: .25, depthWrite: false
    });
    const vessel = lathe([
      [0, .048], [.63, .048], [.73, .056], [.78, .077], [.818, .108], [.84, .152],
      [.852, .208], [.858, .30], [.858, 2.151], [.854, 2.247], [.837, 2.314],
      [.806, 2.37], [.762, 2.421], [.718, 2.46], [.696, 2.50], [.69, 2.544],
      [.69, 2.745], [.678, 2.784], [.61, 2.784], [.61, 2.524], [.63, 2.486]
    ], glass);
    vessel.renderOrder = 2;
    return vessel;
  }

  function makeTallow() {
    const cream = new MeshPhysicalMaterial({
      color: 0xe0a758, roughness: .44, metalness: 0, envMapIntensity: .42,
      clearcoat: .14, clearcoatRoughness: .31
    });

    // The color varies within the fill and follows the jar as it rotates.
    // The softer mottling suggests cooled fat through glass without visible chunks.
    const varying = "varying vec3 tallowPosition;";
    cream.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", `#include <common>
${varying}`)
        .replace("#include <begin_vertex>", `#include <begin_vertex>
          tallowPosition = position;`);

      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", `#include <common>
          ${varying}

          float tallowHash(vec3 point) {
            point = fract(point * .3183099 + vec3(.13, .47, .79));
            point += dot(point, point.yzx + 19.19);
            return fract((point.x + point.y) * point.z);
          }

          float tallowNoise(vec3 point) {
            vec3 cell = floor(point);
            vec3 blend = smoothstep(vec3(0), vec3(1), fract(point));
            float lowerFront = mix(tallowHash(cell), tallowHash(cell + vec3(1, 0, 0)), blend.x);
            float upperFront = mix(tallowHash(cell + vec3(0, 1, 0)), tallowHash(cell + vec3(1, 1, 0)), blend.x);
            float lowerBack = mix(tallowHash(cell + vec3(0, 0, 1)), tallowHash(cell + vec3(1, 0, 1)), blend.x);
            float upperBack = mix(tallowHash(cell + vec3(0, 1, 1)), tallowHash(cell + vec3(1, 1, 1)), blend.x);
            return mix(mix(lowerFront, upperFront, blend.y), mix(lowerBack, upperBack, blend.y), blend.z);
          }
        `)
        .replace("#include <color_fragment>", `#include <color_fragment>
          float broadGrain = tallowNoise(tallowPosition * vec3(3.8, 4.6, 3.8));
          float smallGrain = tallowNoise(tallowPosition * 12.5 + vec3(4.7, 0, 5.3));
          float fineGrain = tallowNoise(tallowPosition * 44.0 + vec3(1.3, 6.1, 0));
          float mottling = .56 * broadGrain + .33 * smallGrain + .11 * fineGrain;
          float bodyHeight = smoothstep(.18, 2.28, tallowPosition.y);
          vec3 warmGradient = mix(vec3(.94, .87, .74), vec3(1.04, 1.06, 1.09), bodyHeight);
          vec3 softGrain = mix(vec3(.94, .90, .82), vec3(1.07, 1.12, 1.16), mottling);
          diffuseColor.rgb *= warmGradient * softGrain;
        `)
        .replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
          roughnessFactor = clamp(roughnessFactor + (fineGrain - .5) * .075, 0.0, 1.0);
        `);
    };

    return lathe([
      [0, .111], [.64, .111], [.725, .121], [.778, .146], [.809, .183], [.819, .224],
      [.824, .3], [.824, 2.15], [.815, 2.263], [.793, 2.328], [.749, 2.382],
      [.711, 2.417], [.688, 2.449], [.662, 2.50], [.647, 2.542], [.641, 2.575], [.580, 2.565], [0, 2.565]
    ], cream);
  }

  function brushedMetal() {
    const canvas = document.createElement("canvas");
    canvas.width = 384;
    canvas.height = 256;
    const context = canvas.getContext("2d");
    const pixels = context.createImageData(canvas.width, canvas.height);
    let seed = 47861;
    for (let y = 0; y < canvas.height; y += 1) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const brushed = 210 + (seed & 31);
      for (let x = 0; x < canvas.width; x += 1) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        const i = (y * canvas.width + x) * 4;
        const luma = brushed + (seed & 15);
        pixels.data.set([luma, luma, luma, 255], i);
      }
    }
    context.putImageData(pixels, 0, 0);
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 8;
    return texture;
  }

  function makeLid() {
    const lid = new Group();
    const brush = brushedMetal();
    const brass = new MeshStandardMaterial({
      map: brush, color: 0xcd8b2a, metalness: .88, roughness: .26, envMapIntensity: 1.65
    });
    const goldEdge = new MeshStandardMaterial({
      color: 0xe7ac45, metalness: .91, roughness: .23, envMapIntensity: 1.65
    });
    const goldTop = new MeshStandardMaterial({
      map: brush, color: 0xd99430, metalness: .87, roughness: .30, envMapIntensity: 1.38
    });
    lid.add(lathe([
      [0, 2.739], [.704, 2.739], [.754, 2.745], [.787, 2.763], [.799, 2.788],
      [.799, 2.96], [.797, 3.005], [.782, 3.040], [.753, 3.061], [.717, 3.064]
    ], brass));
    lid.add(lathe([
      [.722, 3.065], [.701, 3.074], [.672, 3.079], [.635, 3.081],
      [.613, 3.074], [.581, 3.067], [0, 3.067]
    ], goldTop));
    for (const [radius, thickness, height] of [
      [.782, .016, 2.773], [.798, .009, 2.805], [.790, .012, 3.027],
      [.751, .009, 3.063], [.665, .009, 3.078]
    ]) {
      lid.add(ring(radius, thickness, height, goldEdge));
    }
    return lid;
  }

  function labelFromPhoto(photo) {
    // Crop the brand panel from the supplied front view, retaining its printed detail.
    const canvas = document.createElement("canvas");
    canvas.width = 686;
    canvas.height = 820;
    const context = canvas.getContext("2d");
    context.beginPath();
    context.roundRect(0, 0, canvas.width, canvas.height, 17);
    context.clip();
    context.drawImage(photo, 168, 481, 686, 820, 0, 0, canvas.width, canvas.height);
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 8;

    const positions = [];
    const uv = [];
    const indices = [];
    const segments = 80;
    const halfWrap = MathUtils.degToRad(59.5);
    const low = .425;
    const high = 2.198;
    const radius = .862;
    for (let index = 0; index <= segments; index += 1) {
      const angle = MathUtils.lerp(-halfWrap, halfWrap, index / segments);
      const x = Math.sin(angle) * radius;
      const z = Math.cos(angle) * radius;
      const textureU = (Math.sin(angle) / Math.sin(halfWrap) + 1) / 2;
      positions.push(x, low, z, x, high, z);
      uv.push(textureU, 0, textureU, 1);
      if (index < segments) {
        const a = index * 2;
        indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      }
    }

    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
    geometry.setAttribute("uv", new Float32BufferAttribute(uv, 2));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    return new Mesh(geometry, new MeshStandardMaterial({
      map: texture, roughness: .83, metalness: 0, envMapIntensity: .36, alphaTest: .4
    }));
  }

  const CUTOUT = {
    centerY: 1.40,
    halfWidth: .57,
    halfHeight: .76,
    radius: .16,
    backWall: -.22
  };

  function cutAwayRear(material, reveal) {
    const compile = material.onBeforeCompile;
    const programKey = material.customProgramCacheKey();
    material.customProgramCacheKey = () => `${programKey}|rear-section`;
    material.onBeforeCompile = (shader) => {
      compile.call(material, shader);
      shader.uniforms.sectionReveal = reveal;
      const varying = "varying vec3 sectionPosition;";
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", `#include <common>
          ${varying}`)
        .replace("#include <begin_vertex>", `#include <begin_vertex>
          sectionPosition = position;`);
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", `#include <common>
          ${varying}
          uniform float sectionReveal;`)
        .replace("#include <clipping_planes_fragment>", `#include <clipping_planes_fragment>
          if (sectionReveal > 0.0 && sectionPosition.z < ${CUTOUT.backWall.toFixed(2)}) {
            vec2 sectionEdge = abs(sectionPosition.xy - vec2(0.0, ${CUTOUT.centerY.toFixed(2)}))
              - vec2(${(CUTOUT.halfWidth - CUTOUT.radius).toFixed(2)}, ${(CUTOUT.halfHeight - CUTOUT.radius).toFixed(2)});
            float sectionDistance = length(max(sectionEdge, 0.0))
              + min(max(sectionEdge.x, sectionEdge.y), 0.0) - ${CUTOUT.radius.toFixed(2)};
            float sectionTop = ${(CUTOUT.centerY - CUTOUT.halfHeight).toFixed(2)} + ${(2 * CUTOUT.halfHeight).toFixed(2)} * sectionReveal;
            if (sectionDistance < 0.0 && sectionPosition.y <= sectionTop) discard;
          }`);
    };
  }

  function sectionOutline() {
    const points = [];
    for (let corner = 0; corner < 4; corner += 1) {
      const start = corner * Math.PI / 2;
      const x = (corner === 0 || corner === 3 ? 1 : -1) * (CUTOUT.halfWidth - CUTOUT.radius);
      const y = CUTOUT.centerY + (corner < 2 ? 1 : -1) * (CUTOUT.halfHeight - CUTOUT.radius);
      for (let step = 0; step <= 10; step += 1) {
        const angle = start + step * Math.PI / 20;
        points.push(new Vector2(x + CUTOUT.radius * Math.cos(angle), y + CUTOUT.radius * Math.sin(angle)));
      }
    }
    return points;
  }

  function insideSurfaceTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 256;
    const paint = canvas.getContext("2d");
    paint.fillStyle = "#fcf3df";
    paint.fillRect(0, 0, 256, 256);
    for (let index = 0; index < 29; index += 1) {
      const x = (index * 79.73 + 21) % 256;
      const y = (index * 103.17 + 32) % 256;
      const radius = 19 + (index * 13 % 60);
      const cloud = paint.createRadialGradient(x, y, 0, x, y, radius);
      cloud.addColorStop(0, index % 3 === 0 ? "#fffdf5b0" : "#98632c27");
      cloud.addColorStop(1, "#ffffff00");
      paint.fillStyle = cloud;
      paint.fillRect(0, 0, 256, 256);
    }
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    return texture;
  }

  function makeInterior() {
    const group = new Group();
    group.visible = false;
    const outline = sectionOutline();
    const positions = [];
    const colors = [];
    const uv = [];
    const faces = [];
    const rimTone = new Color(0xe6b976);
    const recessTone = new Color(0xa06b35);
    const centerTone = new Color(0xd8a258);
    const wallShade = new Color();
    const layers = [
      { size: 1.025, depth: null },
      { size: .99, depth: -.53 },
      { size: .94, depth: CUTOUT.backWall + .006 }
    ];
    const addVertex = (x, y, z, tone) => {
      positions.push(x, y, z);
      colors.push(tone.r, tone.g, tone.b);
      uv.push(.5 + x / (2 * CUTOUT.halfWidth), .5 + (y - CUTOUT.centerY) / (2 * CUTOUT.halfHeight));
    };

    for (const [layer, { size, depth }] of layers.entries()) {
      for (const point of outline) {
        const x = point.x * size;
        const y = CUTOUT.centerY + (point.y - CUTOUT.centerY) * size;
        const z = depth ?? -Math.sqrt(.836 ** 2 - x * x);
        wallShade.copy(rimTone).lerp(recessTone, layer * .44);
        addVertex(x, y, z, wallShade);
      }
    }
    const edgeCount = outline.length;
    for (let layer = 0; layer < layers.length - 1; layer += 1) {
      for (let index = 0; index < edgeCount; index += 1) {
        const a = layer * edgeCount + index;
        const b = layer * edgeCount + (index + 1) % edgeCount;
        faces.push(a, a + edgeCount, b, b, a + edgeCount, b + edgeCount);
      }
    }

    // Use separate vertices for the floor so its normals stay flat at the bevel.
    const base = positions.length / 3;
    const floorDepth = layers.at(-1).depth;
    for (const { x, y } of outline) {
      addVertex(x * .945, CUTOUT.centerY + (y - CUTOUT.centerY) * .945, floorDepth, centerTone);
    }
    addVertex(0, CUTOUT.centerY, floorDepth, centerTone);
    for (let index = 0; index < edgeCount; index += 1) {
      faces.push(base + edgeCount, base + (index + 1) % edgeCount, base + index);
    }
    const tunnel = new BufferGeometry();
    tunnel.setAttribute("position", new Float32BufferAttribute(positions, 3));
    tunnel.setAttribute("color", new Float32BufferAttribute(colors, 3));
    tunnel.setAttribute("uv", new Float32BufferAttribute(uv, 2));
    tunnel.setIndex(faces);
    tunnel.computeVertexNormals();
    group.add(new Mesh(tunnel, new MeshStandardMaterial({
      map: insideSurfaceTexture(), vertexColors: true, side: DoubleSide, roughness: .82, envMapIntensity: .32
    })));

    // The backing is inside the fill and closes the seam behind the cut lip.
    const backing = new Mesh(new PlaneGeometry(1.52, 1.96), new MeshStandardMaterial({
      color: 0xdfb979, side: DoubleSide, roughness: .78, envMapIntensity: .32
    }));
    backing.position.set(0, 1.34, -.19);
    group.add(backing);

    const rim = new BufferGeometry().setFromPoints(outline.map(({ x, y }) => (
      new Vector3(x, y, -.004 - Math.sqrt(.858 ** 2 - x * x))
    )));
    group.add(new LineLoop(rim, new LineBasicMaterial({
      color: 0xffdca0, transparent: true, opacity: .62, depthWrite: false
    })));

    const nodes = [
      { id: "saturadas", point: new Vector3(.19, 1.84, -.49), color: 0xffd993 },
      { id: "mono", point: new Vector3(-.21, 1.40, -.48), color: 0xe8b86a },
      { id: "poli", point: new Vector3(.13, 1.00, -.49), color: 0xd6dba0 }
    ];
    const beadShape = new SphereGeometry(.077, 24, 16);
    for (const node of nodes) {
      node.marker = new Mesh(beadShape, new MeshPhysicalMaterial({
        color: node.color, roughness: .31, metalness: .24, emissive: node.color,
        emissiveIntensity: .12, clearcoat: .52, envMapIntensity: .82
      }));
      node.marker.position.copy(node.point);
      group.add(node.marker);
    }

    const connectorMaterial = new MeshStandardMaterial({
      color: 0xdcae65, emissive: 0xcf9c50, emissiveIntensity: .12, roughness: .64, metalness: .28
    });
    for (let index = 1; index < nodes.length; index += 1) {
      const from = nodes[index - 1].point;
      const to = nodes[index].point;
      const axis = new Vector3().subVectors(to, from);
      const arm = new Mesh(new CylinderGeometry(.010, .010, axis.length(), 9), connectorMaterial);
      arm.position.copy(from).add(to).multiplyScalar(.5);
      arm.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), axis.normalize());
      group.add(arm);
    }
    return { group, nodes };
  }

  function makeJar(photo) {
    const jar = new Group();
    const tallow = makeTallow();
    const glass = makeGlass();
    const reveal = { value: 0 };
    cutAwayRear(tallow.material, reveal);
    cutAwayRear(glass.material, reveal);
    const interior = makeInterior();
    jar.add(tallow, glass, makeLid(), labelFromPhoto(photo), interior.group);
    const rim = rimMaterial();
    for (const [radius, thickness, height] of [
      [.763, .024, .079], [.815, .016, .136], [.818, .010, .184],
      [.693, .014, 2.54], [.698, .014, 2.59], [.710, .018, 2.647], [.701, .013, 2.697]
    ]) {
      jar.add(ring(radius, thickness, height, rim));
    }
    return { jar, reveal, ...interior };
  }

  function makeShadow() {
    const textureImage = document.createElement("canvas");
    textureImage.width = 128;
    textureImage.height = 128;
    const context = textureImage.getContext("2d");
    const radial = context.createRadialGradient(64, 64, 7, 64, 64, 61);
    radial.addColorStop(0, "#000b");
    radial.addColorStop(.42, "#0008");
    radial.addColorStop(.72, "#0004");
    radial.addColorStop(1, "#0000");
    context.fillStyle = radial;
    context.fillRect(0, 0, 128, 128);
    const mesh = new Mesh(
      new PlaneGeometry(3.7, 3.25),
      new MeshBasicMaterial({ map: new CanvasTexture(textureImage), transparent: true, depthWrite: false })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(.13, .04, -.18);
    mesh.renderOrder = -1;
    return mesh;
  }

  function addLighting(renderer, scene) {
    const studio = new RoomEnvironment();
    const generator = new PMREMGenerator(renderer);
    const environment = generator.fromScene(studio, .045);
    scene.environment = environment.texture;
    scene.environmentIntensity = .68;
    studio.dispose();
    generator.dispose();

    const softbox = new DirectionalLight(0xfff0dc, 1.7);
    softbox.position.set(-4.5, 4.7, 3.2);
    const bounce = new DirectionalLight(0xf6f3e3, .33);
    bounce.position.set(4, 2.7, 1.3);
    const rim = new DirectionalLight(0xffd194, 1.45);
    rim.position.set(2, 4.5, -4);
    scene.add(new HemisphereLight(0xf3f2dc, 0x82714c, .45), softbox, bounce, rim);
    return environment;
  }

  async function createJarViewer(surface, textureSource, initialPose, onInterior) {
    const photo = new Image();
    photo.src = textureSource;
    await photo.decode();

    const canvas = document.createElement("canvas");
    canvas.className = "pote-canvas";
    canvas.setAttribute("aria-hidden", "true");
    const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
    if (!context) throw new Error("WebGL 2 indisponível");
    const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.8));
    renderer.setClearColor(0, 0);
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    const scene = new Scene();
    const camera = new PerspectiveCamera(STUDIO.fov, 1, .1, 30);
    const environment = addLighting(renderer, scene);
    const { jar, reveal, group: cutaway, nodes } = makeJar(photo);
    scene.add(jar, makeShadow());
    surface.append(canvas);

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let current = { ...initialPose };
    let target = { ...initialPose };
    let frame = 0;
    let previousTime = 0;
    let disposed = false;
    let wasInside = false;
    let activeNode = "saturadas";
    const projection = new Vector3();

    function draw() {
      jar.rotation.y = MathUtils.degToRad(current.yaw);
      const elevation = MathUtils.degToRad(current.pitch);
      const distance = STUDIO.distance * Math.max(1, .58 / camera.aspect);
      camera.position.set(0, STUDIO.targetY + Math.sin(elevation) * distance, Math.cos(elevation) * distance);
      camera.lookAt(0, STUDIO.targetY, 0);

      const fromBack = Math.abs(MathUtils.euclideanModulo(current.yaw, 360) - 180);
      const facing = 1 - MathUtils.smoothstep(fromBack, 20, 53);
      const elevationLimit = 1 - MathUtils.smoothstep(current.pitch, 43, 60);
      reveal.value = facing * elevationLimit;
      cutaway.visible = reveal.value > .005;
      const inside = reveal.value > (wasInside ? .56 : .76);
      if (inside) {
        for (const node of nodes) {
          const selected = node.id === activeNode;
          node.marker.scale.setScalar(selected ? 1.19 : .95);
          node.marker.material.emissiveIntensity = selected ? .31 : .10;
        }
      }
      renderer.render(scene, camera);
      if (inside) {
        const points = nodes.map(({ id, point }) => {
          projection.copy(point);
          jar.localToWorld(projection).project(camera);
          return { id, x: (projection.x + 1) * 50, y: (1 - projection.y) * 50 };
        });
        onInterior(true, points);
      } else if (wasInside) {
        onInterior(false, []);
      }
      wasInside = inside;
    }

    function resize() {
      if (disposed) return;
      const { width, height } = surface.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      draw();
    }

    function animate(time) {
      frame = 0;
      const elapsed = previousTime ? Math.min(time - previousTime, 40) : 16;
      previousTime = time;
      const easing = 1 - Math.exp(-elapsed / 74);
      current.yaw = MathUtils.lerp(current.yaw, target.yaw, easing);
      current.pitch = MathUtils.lerp(current.pitch, target.pitch, easing);
      const remaining = Math.abs(current.yaw - target.yaw) + Math.abs(current.pitch - target.pitch);
      if (remaining > .04) frame = requestAnimationFrame(animate);
      else {
        current = { ...target };
        previousTime = 0;
      }
      draw();
    }

    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(surface);
    resize();

    return {
      canvas,
      selectNode(id) {
        activeNode = id;
        draw();
      },
      setPose(pose, instant = false) {
        target = { ...pose };
        if (instant || reduced.matches) {
          cancelAnimationFrame(frame);
          frame = 0;
          previousTime = 0;
          current = { ...target };
          draw();
        } else if (!frame) {
          frame = requestAnimationFrame(animate);
        }
      },
      dispose() {
        disposed = true;
        cancelAnimationFrame(frame);
        sizeObserver.disconnect();
        scene.traverse((object) => {
          object.geometry?.dispose();
          if (object.material) {
            object.material.map?.dispose();
            object.material.dispose();
          }
        });
        environment.dispose();
        renderer.dispose();
        canvas.remove();
      }
    };
  }

  return createJarViewer;
})();
