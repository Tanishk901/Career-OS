// Tiny render registry — breaks the circular import between core logic
// (actions.js, protocol.js, session.js) and the view layer (main.js owns
// the real renderAll/renderTab, wired here once at boot via setRenderer).
let _all = () => {};
let _tab = () => {};

export function setRenderer(all, tab) { _all = all; _tab = tab; }
export function renderAll() { _all(); }
export function renderTab(t) { _tab(t); }
