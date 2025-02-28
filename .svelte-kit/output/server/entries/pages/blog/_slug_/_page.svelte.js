import { k as escape_html, n as bind_props, h as pop, p as push } from "../../../../chunks/index3.js";
import { h as html } from "../../../../chunks/html.js";
function _page($$payload, $$props) {
  push();
  let data = $$props["data"];
  $$payload.out += `<h1 class="mb-4 text-2xl font-bold">${escape_html(data.post.title)}</h1> <p class="mb-6 text-gray-600 italic">Published: ${escape_html(data.post.date)}</p> <div class="prose max-w-none">${html(data.post.content)}</div>`;
  bind_props($$props, { data });
  pop();
}
export {
  _page as default
};
