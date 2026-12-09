"use strict";

(() => {
  const assetDirectory = new URL(".", document.currentScript.src);
  const stage = document.querySelector(".hero-scene");
  const surface = stage.querySelector(".pote-viewer");
  const still = surface.querySelector(".pote-still");
  const views = stage.querySelector(".pote-views");
  const buttons = [...views.querySelectorAll("button")];
  const status = stage.querySelector(".pote-status");
  const interiorButton = views.querySelector('[data-view="interior"]');
  const controlsHint = stage.querySelector(".pote-hint");
  const insidePanel = stage.querySelector(".pote-inside");
  const markers = [...surface.querySelectorAll(".pote-point")];
  const families = [...insidePanel.querySelectorAll("[data-family]")];
  const facts = [...insidePanel.querySelectorAll("[data-family-fact]")];
  const presets = {
    frente: { yaw: 0, pitch: 5, name: "Vista frontal", still: "pote-capa-150g.svg" },
    tresQuartos: { yaw: -34, pitch: 17, name: "Vista em três quartos", still: "pote-tres-quartos.webp" },
    perfil: { yaw: -95, pitch: 8, name: "Vista de perfil", still: "pote-perfil.webp" },
    topo: { yaw: 16, pitch: 62, name: "Vista superior", still: "pote-topo.webp" },
    interior: { yaw: -180, pitch: 7, name: "Vista em corte do interior", still: "pote-interior.webp" }
  };

  let active = "frente";
  let pose = { ...presets.frente };
  let viewer;
  let drag;
  let selectedManually = false;

  function nearestYaw(yaw, previous) {
    return yaw + 360 * Math.round((previous - yaw) / 360);
  }

  function markActive(name) {
    active = name;
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.view === name));
    }
  }

  function showInterior(visible, points = []) {
    if (!active && visible === insidePanel.hidden) {
      interiorButton.setAttribute("aria-pressed", String(visible));
      status.textContent = visible ? "Vista em corte. Explore as três famílias de ácidos graxos." : "Vista livre";
    }
    stage.classList.toggle("is-inside", visible);
    insidePanel.hidden = !visible;
    for (const marker of markers) {
      const point = points.find(({ id }) => id === marker.dataset.point);
      marker.hidden = !point || !visible;
      if (point) {
        marker.style.setProperty("--dot-x", `${point.x}%`);
        marker.style.setProperty("--dot-y", `${point.y}%`);
      }
    }
  }

  function selectFamily(id) {
    for (const button of families) button.setAttribute("aria-pressed", String(button.dataset.family === id));
    for (const marker of markers) marker.setAttribute("aria-pressed", String(marker.dataset.point === id));
    for (const fact of facts) fact.hidden = fact.dataset.familyFact !== id;
    viewer?.selectNode(id);
  }

  for (const button of families) button.addEventListener("click", () => selectFamily(button.dataset.family));
  for (const marker of markers) marker.addEventListener("click", () => selectFamily(marker.dataset.point));

  function selectView(name, instant = false) {
    const view = presets[name];
    pose = { yaw: nearestYaw(view.yaw, pose.yaw), pitch: view.pitch };
    markActive(name);
    status.textContent = view.name;
    if (viewer) viewer.setPose(pose, instant);
    else {
      still.src = new URL(view.still, assetDirectory).href;
      still.alt = `${view.name} do pote Só Tallow de 150 g`;
      surface.classList.toggle("has-render", name !== "frente");
      showInterior(name === "interior");
    }
  }

  function applyOrbit(yaw, pitch, instant) {
    pose = { yaw, pitch: Math.min(72, Math.max(-16, pitch)) };
    if (active) {
      markActive("");
      status.textContent = "Vista livre";
    }
    viewer.setPose(pose, instant);
  }

  function startDrag(event) {
    if (!viewer || drag || event.target.closest(".pote-point") ||
        (event.pointerType === "mouse" && event.button !== 0)) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, ...pose };
    surface.setPointerCapture(event.pointerId);
  }

  function moveDrag(event) {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) < 3 && !surface.classList.contains("is-dragging")) return;
    surface.classList.add("is-dragging");
    applyOrbit(drag.yaw + dx * .53, drag.pitch - dy * .38, true);
  }

  function stopDrag(event) {
    if (drag?.id !== event.pointerId) return;
    drag = null;
    surface.classList.remove("is-dragging");
  }

  const arrowOffsets = { ArrowLeft: [-13, 0], ArrowRight: [13, 0], ArrowUp: [0, 8], ArrowDown: [0, -8] };
  function handleKeys(event) {
    if (!viewer) return;
    const offset = arrowOffsets[event.key];
    if (offset) {
      event.preventDefault();
      applyOrbit(pose.yaw + offset[0], pose.pitch + offset[1], false);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectView("frente");
    }
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      selectedManually = true;
      selectView(button.dataset.view);
    });
  }
  views.hidden = false;

  function enableFullscreen() {
    const expand = stage.querySelector(".pote-expand");
    const home = stage.parentElement;
    const dialog = document.querySelector("#pote-tela-cheia");
    const frame = dialog.querySelector(".pote-fullscreen-frame");
    const exit = frame.querySelector(".pote-exit");
    if (typeof dialog.showModal !== "function") return;

    let pageScroll = 0;
    let hasNativeFullscreen = false;
    expand.hidden = false;

    expand.addEventListener("click", () => {
      pageScroll = window.scrollY;
      home.classList.add("is-expanded");
      frame.append(stage);
      dialog.showModal();
      document.documentElement.classList.add("pote-is-fullscreen");

      if (document.fullscreenEnabled && typeof frame.requestFullscreen === "function") {
        frame.requestFullscreen({ navigationUI: "hide" }).then(() => {
          if (!dialog.open && document.fullscreenElement === frame) return document.exitFullscreen();
        }).catch(() => {
          // The modal still fills the viewport when native fullscreen is unavailable.
        });
      }
    });

    exit.addEventListener("click", () => dialog.close());
    dialog.addEventListener("close", async () => {
      if (document.fullscreenElement === frame) await document.exitFullscreen().catch(() => {});
      home.append(stage);
      home.classList.remove("is-expanded");
      document.documentElement.classList.remove("pote-is-fullscreen");
      window.scrollTo({ top: pageScroll, behavior: "instant" });
      expand.focus({ preventScroll: true });
    });

    document.addEventListener("fullscreenchange", () => {
      if (document.fullscreenElement === frame) {
        hasNativeFullscreen = true;
      } else if (hasNativeFullscreen) {
        hasNativeFullscreen = false;
        if (dialog.open) dialog.close();
      }
    });
  }

  enableFullscreen();

  function loadScript(filename) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = new URL(filename, assetDirectory).href;
      script.addEventListener("load", resolve, { once: true });
      script.addEventListener("error", reject, { once: true });
      document.head.append(script);
    });
  }

  async function mountModel() {
    try {
      // The static views stay available if the browser cannot initialize WebGL.
      await loadScript("three-pote.js?v=6");
      await loadScript("pote-3d.js?v=6");
      viewer = await window.SO_TALLOW_JAR_VIEWER(surface, window.SO_TALLOW_JAR_TEXTURE, pose, showInterior);
      const selected = families.find((button) => button.getAttribute("aria-pressed") === "true");
      viewer.selectNode(selected.dataset.family);
      surface.classList.add("has-webgl");
      surface.tabIndex = 0;
      surface.setAttribute("aria-label", "Pote Só Tallow em 3D. Use as setas para girar; Home volta à frente.");
      controlsHint.hidden = false;
      viewer.canvas.addEventListener("webglcontextlost", () => {
        viewer.dispose();
        viewer = null;
        drag = null;
        surface.classList.remove("has-webgl", "is-dragging");
        surface.removeAttribute("tabindex");
        surface.setAttribute("aria-label", "Vistas do pote Só Tallow");
        controlsHint.hidden = true;
        selectView(active || (insidePanel.hidden ? "frente" : "interior"), true);
      }, { once: true });
      surface.addEventListener("pointerdown", startDrag);
      surface.addEventListener("pointermove", moveDrag);
      surface.addEventListener("pointerup", stopDrag);
      surface.addEventListener("pointercancel", stopDrag);
      surface.addEventListener("lostpointercapture", stopDrag);
      surface.addEventListener("keydown", handleKeys);
      if (!selectedManually) {
        selectView("tresQuartos");
      }
    } catch {
      // Buttons continue to switch between the available static views.
    }
  }

  mountModel();
})();
