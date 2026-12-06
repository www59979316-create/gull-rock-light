// engine.js — the game's engine: the render loop, Wren's walk-to-then-act movement,
// pointer and keyboard input, the hover chip that names what answers back, the
// satchel strip, scene changes, and the ending.

import { STAGE_W, STAGE_H, FLOOR_Y, WALK_SPEED } from './config.js';
import { SCENES, wrongUseLine } from './scenes.js';
import { ITEMS } from './items.js';
import { drawWren } from './character.js';
import { giveItem, removeItem } from './state.js';
import { sound } from './sound.js';

export class Game {
  constructor(dom, state, dialogue) {
    this.canvas = dom.canvas;
    this.ctx = dom.canvas.getContext('2d');
    this.chip = dom.chip;
    this.inventoryEl = dom.inventory;
    this.endCard = dom.endCard;
    this.endText = dom.endText;
    this.state = state;
    this.dialogue = dialogue;
    this.hover = null; // the hotspot under the mouse
    this.pinnedChip = null; // { text, x, y } held still for screenshots
    this.fade = 0; // scene-change fade, 0..1
    this.lastStep = 0;
    this.over = false;
    this.api = {
      state,
      say: (lines) => this.dialogue.say(lines),
      give: (id) => { giveItem(state, id); this.renderInventory(); },
      remove: (id) => { removeItem(state, id); this.renderInventory(); },
      goto: (scene, x) => this.changeScene(scene, x),
    };
    this.bindInput(dom);
    this.renderInventory();
  }

  // ------------------------------------------------------------- input

  bindInput(dom) {
    const pos = (ev) => {
      const r = this.canvas.getBoundingClientRect();
      return {
        x: (ev.clientX - r.left) * (STAGE_W / r.width),
        y: (ev.clientY - r.top) * (STAGE_H / r.height),
        clientX: ev.clientX - r.left,
        clientY: ev.clientY - r.top,
      };
    };
    this.canvas.addEventListener('mousemove', (ev) => {
      const p = pos(ev);
      this.hover = this.hotspotAt(p.x, p.y);
      this.moveChip(p);
    });
    this.canvas.addEventListener('mouseleave', () => { this.hover = null; this.moveChip(null); });
    this.canvas.addEventListener('click', (ev) => {
      const p = pos(ev);
      this.clickAt(p.x, p.y);
    });
    dom.dialogueBar.addEventListener('click', () => this.dialogue.advance());
    window.addEventListener('keydown', (ev) => {
      if (ev.code === 'Space' || ev.code === 'Enter') {
        if (this.dialogue.advance()) ev.preventDefault();
      } else if (ev.code === 'Escape') {
        this.state.selected = null;
        this.renderInventory();
      } else if (!this.dialogue.active && (ev.code === 'ArrowLeft' || ev.code === 'ArrowRight')) {
        const dir = ev.code === 'ArrowLeft' ? -1 : 1;
        this.walkTo(this.state.wren.x + dir * 140, null);
      }
    });
  }

  hotspotAt(x, y) {
    const scene = SCENES[this.state.scene];
    for (const h of scene.hotspots) {
      if (h.visible && !h.visible(this.state)) continue;
      const [hx, hy, hw, hh] = h.rect;
      if (x >= hx && x <= hx + hw && y >= hy && y <= hy + hh) return h;
    }
    return null;
  }

  moveChip(p) {
    if (this.pinnedChip) {
      this.chip.style.display = 'block';
      this.chip.textContent = this.pinnedChip.text;
      this.chip.style.left = `${this.pinnedChip.x}px`;
      this.chip.style.top = `${this.pinnedChip.y}px`;
      return;
    }
    if (!p || !this.hover || this.dialogue.active) {
      this.chip.style.display = 'none';
      this.canvas.style.cursor = 'default';
      return;
    }
    const h = this.hover;
    const sel = this.state.selected;
    this.chip.textContent = sel
      ? `Use ${ITEMS[sel].name} on ${h.label(this.state)}`
      : `${h.verb(this.state)} ${h.label(this.state)}`;
    this.chip.style.display = 'block';
    this.chip.style.left = `${p.clientX + 14}px`;
    this.chip.style.top = `${p.clientY + 16}px`;
    this.canvas.style.cursor = 'pointer';
  }

  // ------------------------------------------------------------- acting

  clickAt(x, y) {
    if (this.over) return;
    if (this.dialogue.active) { this.dialogue.advance(); return; }
    this.state.clicks++;
    const spot = this.hotspotAt(x, y);
    if (spot) {
      this.walkTo(spot.standX, () => this.actOn(spot));
    } else {
      this.walkTo(x, null);
    }
  }

  actOn(spot) {
    const s = this.state;
    const sel = s.selected;
    if (sel) {
      const handled = spot.useItem ? spot.useItem(sel, this.api) : false;
      if (handled) {
        s.selected = null;
        this.renderInventory();
      } else {
        sound.fail();
        this.dialogue.say([wrongUseLine(ITEMS[sel].name, spot.label(s))]);
      }
    } else {
      spot.use(this.api);
    }
    this.checkEnding();
  }

  walkTo(x, after) {
    const w = this.state.wren;
    w.targetX = Math.max(36, Math.min(STAGE_W - 36, x));
    w.after = after;
    w.walking = true;
    if (Math.abs(w.targetX - w.x) > 4) w.dir = w.targetX > w.x ? 1 : -1;
  }

  changeScene(scene, x) {
    this.state.scene = scene;
    this.state.wren.x = x;
    this.state.wren.targetX = null;
    this.state.wren.walking = false;
    this.state.selected = null;
    this.fade = 1;
    this.renderInventory();
  }

  checkEnding() {
    if (!this.state.pendingEnd) return;
    const wait = () => {
      if (this.dialogue.active) { setTimeout(wait, 300); return; }
      this.state.pendingEnd = false;
      this.state.ended = true;
      this.over = true;
      const secs = Math.round((Date.now() - this.state.startedAt) / 1000);
      const mm = Math.floor(secs / 60);
      const ss = String(secs % 60).padStart(2, '0');
      this.endText.textContent =
        `The Petrel is past the rocks and making for the harbour. ` +
        `You lit the light in ${mm}:${ss}, in ${this.state.clicks} clicks. Tomas is already asleep.`;
      this.endCard.style.display = 'flex';
    };
    setTimeout(wait, 600);
  }

  // ------------------------------------------------------------- inventory

  renderInventory() {
    const s = this.state;
    this.inventoryEl.querySelectorAll('.slot').forEach((el) => el.remove());
    for (const id of s.inventory) {
      const item = ITEMS[id];
      const slot = document.createElement('div');
      slot.className = 'slot' + (s.selected === id ? ' selected' : '');
      slot.innerHTML = `${item.icon}<span class="tip">${item.name}</span>`;
      slot.title = item.name;
      slot.addEventListener('click', () => this.clickItem(id));
      this.inventoryEl.appendChild(slot);
    }
  }

  clickItem(id) {
    const s = this.state;
    if (this.dialogue.active) { this.dialogue.advance(); return; }
    if (s.selected === id) {
      // A second click on the held item: look at it properly.
      s.selected = null;
      this.dialogue.say([ITEMS[id].examine]);
    } else {
      s.selected = id;
      sound.step();
    }
    this.renderInventory();
  }

  // ------------------------------------------------------------- the loop

  start() {
    let last = performance.now();
    const frame = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      this.update(dt, now);
      this.paint(now / 1000);
      this.dialogue.tick(now);
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  update(dt, now) {
    const w = this.state.wren;
    if (w.walking && w.targetX !== null) {
      const dx = w.targetX - w.x;
      const step = WALK_SPEED * dt;
      if (Math.abs(dx) <= step) {
        w.x = w.targetX;
        w.walking = false;
        w.targetX = null;
        const after = w.after;
        w.after = null;
        if (after) after();
      } else {
        w.x += Math.sign(dx) * step;
        w.bob += dt * 11;
        if (now - this.lastStep > 300) { this.lastStep = now; sound.step(); }
      }
    }
    if (this.fade > 0) this.fade = Math.max(0, this.fade - dt * 2.2);
  }

  paint(t) {
    const { ctx, state } = this;
    const scene = SCENES[state.scene];
    scene.paint(ctx, state, t);
    const floorY = scene.floorY ?? FLOOR_Y;
    drawWren(ctx, state.wren.x, floorY, state.wren.dir, state.wren.bob, state.wren.walking);
    if (this.fade > 0) {
      ctx.fillStyle = `rgba(3,5,10,${this.fade})`;
      ctx.fillRect(0, 0, STAGE_W, STAGE_H);
    }
  }

  // Pose a fixed, screenshot-ready moment (see shots.js).
  poseShot(pose) {
    pose.setup(this.state, this.api);
    this.renderInventory();
    if (pose.line) this.dialogue.pin(pose.line);
    if (pose.chip) this.pinnedChip = pose.chip;
    this.moveChip(null);
  }
}
