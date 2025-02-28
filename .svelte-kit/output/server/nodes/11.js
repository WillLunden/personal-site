

export const index = 11;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/whisky/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/11.DR5ZZvHg.js","_app/immutable/chunks/CQmm9xn5.js","_app/immutable/chunks/Br3QxRwn.js","_app/immutable/chunks/SD0kXQdU.js"];
export const stylesheets = ["_app/immutable/assets/11.BDfrMvPs.css"];
export const fonts = [];
