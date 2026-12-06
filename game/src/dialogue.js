// dialogue.js — the dialogue bar: a queue of lines, each with a speaker, shown one at
// a time with a typewriter reveal. Clicking (or Space) completes a line, then moves on.

const TYPE_MS = 14; // milliseconds per character

export class Dialogue {
  constructor(barEl, whoEl, textEl, statusEl) {
    this.bar = barEl;
    this.who = whoEl;
    this.text = textEl;
    this.status = statusEl;
    this.queue = [];
    this.current = null;
    this.shown = 0; // characters revealed of the current line
    this.lastType = 0;
    this.onEmpty = null; // called when the last line is dismissed
  }

  get active() {
    return this.current !== null;
  }

  // Queue lines: [{ who, text }]. A bare string is narration (no speaker name).
  say(lines) {
    const list = (Array.isArray(lines) ? lines : [lines]).map((l) =>
      typeof l === 'string' ? { who: '', text: l } : l);
    this.queue.push(...list);
    if (!this.current) this.next();
  }

  next() {
    this.current = this.queue.shift() ?? null;
    this.shown = 0;
    this.lastType = 0;
    if (this.current) {
      this.bar.style.display = 'block';
      this.who.textContent = this.current.who;
      this.text.textContent = '';
      this.status.textContent = `${this.current.who}: ${this.current.text}`;
    } else {
      this.bar.style.display = 'none';
      if (this.onEmpty) { const f = this.onEmpty; this.onEmpty = null; f(); }
    }
  }

  // Advance: finish the reveal, or dismiss the line. Returns true if it consumed the click.
  advance() {
    if (!this.current) return false;
    if (this.shown < this.current.text.length) {
      this.shown = this.current.text.length;
      this.text.textContent = this.current.text;
    } else {
      this.next();
    }
    return true;
  }

  // Called from the render loop; reveals characters over time.
  tick(now) {
    if (!this.current) return;
    const full = this.current.text;
    if (this.shown >= full.length) return;
    if (!this.lastType) this.lastType = now;
    const add = Math.floor((now - this.lastType) / TYPE_MS);
    if (add > 0) {
      this.shown = Math.min(full.length, this.shown + add);
      this.lastType = now;
      this.text.textContent = full.slice(0, this.shown);
    }
  }

  // Pin a line open, fully revealed, for as long as it is set (used by screenshots).
  pin(line) {
    this.queue = [];
    this.current = typeof line === 'string' ? { who: '', text: line } : line;
    this.shown = this.current.text.length;
    this.bar.style.display = 'block';
    this.who.textContent = this.current.who;
    this.text.textContent = this.current.text;
  }
}
