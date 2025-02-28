

export const index = 6;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/blog/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/6.qZbWSNpe.js","_app/immutable/chunks/CQmm9xn5.js","_app/immutable/chunks/Br3QxRwn.js","_app/immutable/chunks/SD0kXQdU.js"];
export const stylesheets = [];
export const fonts = [];
