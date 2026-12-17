"use strict";

(() => {
  const { categories, layers, models, pieces, palette, skinTones } = window.Atelie;
  const byId = Object.fromEntries(pieces.map(piece => [piece.id, piece]));
  const byCategory = Object.fromEntries(categories.map(category => [category.id, category]));
  const defaultHair = { masculino: byId["cabelo-curto"] };
  const newLook = () => ({ worn: new Map(), colors: new Map(), selected: null, skinTone: skinTones[0][1] });
  const looks = Object.fromEntries(Object.keys(models).map(id => [id, newLook()]));
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const dragViewport = matchMedia("(min-width: 831px) and (hover: hover) and (pointer: fine)");
  const touchPointer = matchMedia("(any-pointer: coarse)");

  const ui = {
    modelSwitch: document.querySelector(".model-switch"),
    skinSwatches: document.querySelector("#skin-swatches"),
    customSkin: document.querySelector("#custom-skin"),
    drawing: document.querySelector("#model-art"),
    stage: document.querySelector("#drop-stage"),
    dropLabel: document.querySelector("#drop-label"),
    lookList: document.querySelector("#look-list"),
    clearLook: document.querySelector("#clear-look"),
    categoryList: document.querySelector("#categories"),
    catalog: document.querySelector("#catalog"),
    pieceCount: document.querySelector("#piece-count"),
    swatches: document.querySelector("#swatches"),
    customColor: document.querySelector("#custom-color"),
    eraser: document.querySelector("#eraser"),
    clearPiece: document.querySelector("#clear-piece"),
    announcement: document.querySelector("#announcement"),
    helpDialog: document.querySelector("#help-dialog"),
  };

  let model = "feminino";
  let modelName = "Feminino";
  let category = "vestidos";
  let color = palette[0][1];
  let drag = null;
  let paintTap = null;
  let ignoreClick = false;
  const look = () => looks[model];
  const wornIn = slot => look().worn.get(slot) ?? (slot === "hair" ? defaultHair[model] : undefined);

  function swatchButtons(colors) {
    return colors.map(([name, hex]) => `
      <button type="button" class="swatch" data-color="${hex}" style="--swatch:${hex}" title="${name}" aria-label="${name}" aria-pressed="false"></button>`).join("");
  }

  function renderSkinTone() {
    const tone = look().skinTone;
    const [red, green, blue] = tone.slice(1).match(/../g).map(channel => {
      const value = parseInt(channel, 16) / 255;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    const luminance = 0.2126 * red + 0.7152 * green + 0.0722 * blue;
    ui.drawing.style.setProperty("--skin-tone", tone);
    ui.drawing.style.setProperty("--skin-features", luminance < 0.12 ? "#ffe6d7" : "#382c46");
    if (ui.customSkin.value !== tone) ui.customSkin.value = tone;
    ui.customSkin.parentElement.classList.toggle("is-custom", !skinTones.some(([, hex]) => hex === tone));
    for (const swatch of ui.skinSwatches.querySelectorAll("[data-color]")) {
      swatch.setAttribute("aria-pressed", swatch.dataset.color === tone);
    }
  }

  function drawPiece(piece, options = {}) {
    const { stage = false, section = "front", complete = false } = options;
    const colors = look().colors.get(piece.id);
    const shapes = (parts, prefix = "") => parts.map(({ label, path }, index) => {
      const key = prefix + index;
      const paint = colors?.[key] ?? "#ffffff";
      const mirror = piece.mirrored && index % 2 === 1 ? ' transform="translate(260 0) scale(-1 1)"' : "";
      const hitArea = stage ? ` data-part="${key}" role="button" tabindex="0" aria-label="${piece.name}, ${label}"` : ` data-part="${key}"`;
      return `<path d="${path}" fill="${paint}"${mirror}${hitArea}/>`;
    }).join("");

    let drawing = section === "back" || complete ? shapes(piece.back, "atras-") : "";
    if (section === "front" || complete) {
      drawing += shapes(piece.parts);
      if (piece.details) {
        drawing += `<path class="detail" d="${piece.details}"/>`;
        if (piece.mirrored) {
          drawing += `<path class="detail" d="${piece.details}" transform="translate(260 0) scale(-1 1)"/>`;
        }
      }
    }
    if (section === "head" || complete) drawing += shapes(piece.head ?? [], "head-");
    return `<g class="garment" data-piece="${piece.id}">${drawing}</g>`;
  }

  function renderStage() {
    const slots = look().worn;
    const worn = [...slots.values()];
    if (!slots.has("hair") && defaultHair[model]) worn.push(defaultHair[model]);
    worn.sort((a, b) => layers[a.slot] - layers[b.slot]);
    const back = worn.filter(piece => piece.back.length).map(piece => drawPiece(piece, { stage: true, section: "back" }));
    const front = [
      ...worn.map(piece => ({ order: layers[piece.slot], art: drawPiece(piece, { stage: true }) })),
      ...worn.filter(piece => piece.head?.length).map(piece => ({
        order: layers.headpiece, art: drawPiece(piece, { stage: true, section: "head" }),
      })),
    ].sort((a, b) => a.order - b.order);
    ui.drawing.setAttribute("viewBox", model === "bebe" ? "20 53 220 307" : "0 0 260 400");
    ui.drawing.innerHTML = back.join("") + models[model] + front.map(layer => layer.art).join("");
    ui.drawing.classList.toggle("has-hair", slots.has("hair"));
    ui.drawing.classList.toggle("covers-top", slots.has("underTop") || slots.has("top") || slots.has("outfit"));
    ui.drawing.classList.toggle("covers-bottom", slots.has("underBottom") || slots.has("bottom") || slots.has("outfit"));
    ui.drawing.setAttribute("aria-label", `${modelName} no palco`);
    ui.dropLabel.hidden = slots.size > 0;
    ui.clearLook.disabled = slots.size === 0;
    ui.lookList.innerHTML = worn.length === 0
      ? '<span class="empty-look">Nenhuma peça no look</span>'
      : worn.map(piece => `
        <span class="look-chip">
          <button type="button" data-select="${piece.id}" aria-pressed="false">${piece.name}</button>
          ${piece === defaultHair[model] ? "" : `<button type="button" data-remove="${piece.id}" aria-label="Tirar ${piece.name}">${icon("close")}</button>`}
        </span>`).join("");
    renderSelection();
  }

  function renderSelection() {
    const selected = look().selected;
    ui.clearPiece.disabled = !selected || !look().colors.has(selected);
    for (const button of ui.lookList.querySelectorAll("[data-select]")) {
      const active = button.dataset.select === selected;
      button.setAttribute("aria-pressed", active);
      button.parentElement.classList.toggle("is-selected", active);
    }
    for (const group of ui.drawing.querySelectorAll(".garment")) {
      group.classList.toggle("is-selected", group.dataset.piece === selected);
    }
  }

  function renderCategories() {
    const available = new Set(pieces.filter(piece => piece.models.includes(model)).map(piece => piece.category));
    if (!available.has(category)) category = "roupas";
    ui.categoryList.innerHTML = categories.filter(item => available.has(item.id)).map(item => `
      <button class="category" type="button" data-category="${item.id}" aria-pressed="${item.id === category}">
        ${icon(item.icon)}${item.label}
      </button>`).join("");
  }

  function renderCatalog() {
    stopDrag();
    const current = pieces.filter(piece => piece.category === category && piece.models.includes(model));
    ui.pieceCount.textContent = current.length + (current.length === 1 ? " peça" : " peças");
    ui.catalog.setAttribute("aria-label", byCategory[category].label);
    ui.catalog.innerHTML = current.map(piece => {
      const worn = wornIn(piece.slot) === piece;
      return `
        <button type="button" class="piece" data-item="${piece.id}" aria-pressed="${worn}" aria-label="Vestir ${piece.name}">
          <span class="piece-illustration" style="--tint:${piece.tint}">
            <svg class="thumbnail" viewBox="${piece.box}" aria-hidden="true">${drawPiece(piece, { complete: true })}</svg>
            <span class="piece-mark">${icon(worn ? "check" : "plus")}</span>
          </span>
          <span class="piece-name">${piece.name}</span>
        </button>`;
    }).join("");
    ui.catalog.scrollTop = 0;
  }

  function updateCatalogMarks() {
    for (const button of ui.catalog.querySelectorAll("[data-item]")) {
      const piece = byId[button.dataset.item];
      const worn = wornIn(piece.slot) === piece;
      button.setAttribute("aria-pressed", worn);
      button.querySelector(".piece-mark").innerHTML = icon(worn ? "check" : "plus");
    }
  }

  function announce(message) {
    ui.announcement.textContent = message;
  }

  function wear(piece) {
    const { worn } = look();
    if (piece.slot === "outfit") {
      worn.delete("top");
      worn.delete("bottom");
    } else if (piece.slot === "top" || piece.slot === "bottom") {
      worn.delete("outfit");
    }
    if (piece === defaultHair[model]) worn.delete(piece.slot);
    else worn.set(piece.slot, piece);
    look().selected = piece.id;
    renderStage();
    updateCatalogMarks();
    announce(piece.name + " no look.");
  }

  function removePiece(piece) {
    look().worn.delete(piece.slot);
    if (look().selected === piece.id) look().selected = null;
    renderStage();
    updateCatalogMarks();
    announce(piece.name + " saiu do look.");
  }

  function paintPart(target) {
    const piece = target.closest("[data-piece]").dataset.piece;
    const key = target.dataset.part;
    const current = look();
    const colors = current.colors.get(piece) ?? {};
    if (color === null || color === "#ffffff") {
      delete colors[key];
    } else {
      colors[key] = color;
    }
    if (Object.keys(colors).length) current.colors.set(piece, colors);
    else current.colors.delete(piece);
    current.selected = piece;
    refreshPieceColor(piece);
    renderSelection();
  }

  function refreshPieceColor(piece) {
    const colors = look().colors.get(piece);
    for (const surface of [ui.drawing, ui.catalog]) {
      for (const path of surface.querySelectorAll(`[data-piece="${piece}"] [data-part]`)) {
        path.setAttribute("fill", colors?.[path.dataset.part] ?? "#ffffff");
      }
    }
  }

  function selectColor(nextColor) {
    color = nextColor;
    for (const swatch of ui.swatches.querySelectorAll("[data-color]")) {
      swatch.setAttribute("aria-pressed", swatch.dataset.color === color);
    }
    ui.eraser.setAttribute("aria-pressed", color === null);
    const isCustom = color !== null && !palette.some(([, hex]) => hex === color);
    const picker = ui.customColor.parentElement;
    picker.classList.toggle("is-custom", isCustom);
    if (isCustom) ui.customColor.value = color;
    picker.style.setProperty("--custom-color", color);
  }

  function startDrag(event) {
    if (drag) return;
    ignoreClick = false;
    if (event.pointerType !== "mouse" || !document.body.classList.contains("can-drag")) return;
    const card = event.target.closest("[data-item]");
    if (!card || event.button !== 0 || !event.isPrimary) return;
    drag = {
      piece: byId[card.dataset.item], pointerId: event.pointerId,
      x: event.clientX, y: event.clientY, preview: null,
    };
    card.setPointerCapture(event.pointerId);
  }

  function canDrop(event) {
    const target = document.elementFromPoint(event.clientX, event.clientY);
    return Boolean(target && ui.stage.contains(target));
  }

  function moveDrag(event) {
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (!drag.preview) {
      const moved = Math.hypot(event.clientX - drag.x, event.clientY - drag.y);
      if (moved < 7) return;
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "drag-preview");
      svg.setAttribute("viewBox", drag.piece.box);
      svg.setAttribute("aria-hidden", "true");
      svg.innerHTML = drawPiece(drag.piece, { complete: true });
      drag.preview = document.body.appendChild(svg);
      document.body.classList.add("dragging");
    }
    drag.preview.style.transform = `translate(${event.clientX - 52}px, ${event.clientY - 60}px)`;
    ui.stage.classList.toggle("is-target", canDrop(event));
  }

  function stopDrag(event) {
    if (!drag || (event && event.pointerId !== drag.pointerId)) return;
    const { piece, preview } = drag;
    drag = null;
    if (!preview) return;

    const shouldWear = event?.type === "pointerup" && canDrop(event);
    ignoreClick = true;
    preview.remove();
    ui.stage.classList.remove("is-target");
    document.body.classList.remove("dragging");
    if (shouldWear) wear(piece);
  }

  function updateDragAvailability() {
    const canDrag = dragViewport.matches && !touchPointer.matches;
    document.body.classList.toggle("can-drag", canDrag);
    if (!canDrag) stopDrag();
  }

  ui.modelSwitch.addEventListener("click", event => {
    const button = event.target.closest("[data-model]");
    if (!button || button.dataset.model === model) return;
    stopDrag();
    model = button.dataset.model;
    modelName = button.textContent.trim();
    for (const option of ui.modelSwitch.querySelectorAll("[data-model]")) {
      option.setAttribute("aria-pressed", option === button);
    }
    renderSkinTone();
    renderStage();
    renderCategories();
    renderCatalog();
    announce(`${modelName} no palco.`);
  });

  ui.skinSwatches.innerHTML = swatchButtons(skinTones);
  ui.skinSwatches.addEventListener("click", event => {
    const swatch = event.target.closest("[data-color]");
    if (!swatch) return;
    look().skinTone = swatch.dataset.color;
    renderSkinTone();
  });
  function applyCustomSkin() {
    if (look().skinTone === ui.customSkin.value) return;
    look().skinTone = ui.customSkin.value;
    renderSkinTone();
  }
  ui.customSkin.addEventListener("input", applyCustomSkin);
  ui.customSkin.addEventListener("change", applyCustomSkin);

  ui.categoryList.addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (!button || button.dataset.category === category) return;
    category = button.dataset.category;
    for (const option of ui.categoryList.querySelectorAll("[data-category]")) {
      option.setAttribute("aria-pressed", option === button);
    }
    renderCatalog();
  });

  dragViewport.addEventListener("change", updateDragAvailability);
  touchPointer.addEventListener("change", updateDragAvailability);
  updateDragAvailability();
  ui.catalog.addEventListener("pointerdown", startDrag);
  ui.catalog.addEventListener("pointermove", moveDrag);
  ui.catalog.addEventListener("pointerup", stopDrag);
  ui.catalog.addEventListener("pointercancel", stopDrag);
  ui.catalog.addEventListener("lostpointercapture", stopDrag);
  ui.catalog.addEventListener("click", event => {
    const button = event.target.closest("[data-item]");
    if (button && (!ignoreClick || event.detail === 0)) wear(byId[button.dataset.item]);
  });

  ui.lookList.addEventListener("click", event => {
    const remove = event.target.closest("[data-remove]");
    const select = event.target.closest("[data-select]");
    if (remove) {
      removePiece(byId[remove.dataset.remove]);
      (ui.lookList.querySelector("[data-select]") ?? ui.modelSwitch.querySelector('[aria-pressed="true"]')).focus();
    } else if (select) {
      look().selected = select.dataset.select;
      renderSelection();
    }
  });

  ui.clearLook.addEventListener("click", () => {
    look().worn.clear();
    look().selected = null;
    renderStage();
    updateCatalogMarks();
    ui.modelSwitch.querySelector('[aria-pressed="true"]').focus();
    announce("Look limpo.");
  });

  ui.clearPiece.addEventListener("click", () => {
    const selected = look().selected;
    if (!selected) return;
    look().colors.delete(selected);
    refreshPieceColor(selected);
    renderSelection();
    ui.lookList.querySelector(`[data-select="${selected}"]`)?.focus();
    announce("As cores da peça foram limpas.");
  });

  ui.swatches.insertAdjacentHTML("afterbegin", swatchButtons(palette));
  ui.swatches.addEventListener("click", event => {
    const swatch = event.target.closest("[data-color]");
    if (swatch) selectColor(swatch.dataset.color);
  });
  for (const event of ["click", "input", "change"]) {
    ui.customColor.addEventListener(event, () => selectColor(ui.customColor.value));
  }
  ui.eraser.addEventListener("click", () => selectColor(null));
  ui.drawing.addEventListener("pointerdown", event => {
    const area = event.target.closest("[data-part]");
    if (area && event.pointerType === "touch" && event.isPrimary) {
      paintTap = { area, id: event.pointerId, x: event.clientX, y: event.clientY };
    }
  });
  ui.drawing.addEventListener("pointerup", event => {
    if (!paintTap || event.pointerId !== paintTap.id) return;
    const { area, x, y } = paintTap;
    paintTap = null;
    const moved = Math.hypot(event.clientX - x, event.clientY - y);
    if (moved < 10 && ui.drawing.contains(area)) paintPart(area);
  });
  ui.drawing.addEventListener("pointercancel", event => {
    if (event.pointerId === paintTap?.id) paintTap = null;
  });
  ui.drawing.addEventListener("click", event => {
    const area = event.target.closest("[data-part]");
    if (area && event.pointerType !== "touch" && !event.sourceCapabilities?.firesTouchEvents) paintPart(area);
  });
  ui.drawing.addEventListener("keydown", event => {
    const area = event.target.closest("[data-part]");
    if (!area || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    paintPart(area);
  });

  document.querySelector("#open-help").addEventListener("click", () => ui.helpDialog.showModal());

  selectColor(color);
  renderSkinTone();
  renderStage();
  renderCategories();
  renderCatalog();
})();
