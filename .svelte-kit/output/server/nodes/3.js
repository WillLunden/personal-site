import * as universal from '../entries/pages/whisky/_layout.ts.js';

export const index = 3;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/whisky/_layout.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/whisky/+layout.ts";
export const imports = ["_app/immutable/nodes/3.BWFol41L.js","_app/immutable/chunks/BGm1Ay_o.js","_app/immutable/chunks/CQmm9xn5.js","_app/immutable/chunks/Br3QxRwn.js","_app/immutable/chunks/SD0kXQdU.js","_app/immutable/chunks/CPGsFJ5Z.js","_app/immutable/chunks/DjH1z5MC.js","_app/immutable/chunks/DcDF2b5D.js","_app/immutable/chunks/CqkSG8jj.js","_app/immutable/chunks/CYn3W7xu.js","_app/immutable/chunks/BhhUdfhI.js","_app/immutable/chunks/CcT7elZ_.js","_app/immutable/chunks/-aL5LVoE.js","_app/immutable/chunks/CAQw71-9.js"];
export const stylesheets = ["_app/immutable/assets/3.CwPBPuvv.css","_app/immutable/assets/all.D_gAAuTu.css"];
export const fonts = ["_app/immutable/assets/fa-brands-400.D_cYUPeE.woff2","_app/immutable/assets/fa-brands-400.D1LuMI3I.ttf","_app/immutable/assets/fa-regular-400.BjRzuEpd.woff2","_app/immutable/assets/fa-regular-400.DZaxPHgR.ttf","_app/immutable/assets/fa-solid-900.CTAAxXor.woff2","_app/immutable/assets/fa-solid-900.D0aA9rwL.ttf","_app/immutable/assets/fa-v4compatibility.C9RhG_FT.woff2","_app/immutable/assets/fa-v4compatibility.CCth-dXg.ttf"];
