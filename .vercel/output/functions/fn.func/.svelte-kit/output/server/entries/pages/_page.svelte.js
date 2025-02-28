import { v as fallback, k as escape_html, n as bind_props, h as pop, p as push, q as ensure_array_like, z as head } from "../../chunks/index3.js";
import "clsx";
import { N as Navbar, S as Socialbar } from "../../chunks/Socialbar.js";
/* empty css                   */
function Typewriter($$payload, $$props) {
  push();
  let text = fallback($$props["text"], "");
  let typingSpeed = fallback($$props["typingSpeed"], 40);
  let displayed = "";
  $$payload.out += `<p class="mb-2">${escape_html(displayed)}</p>`;
  bind_props($$props, { text, typingSpeed });
  pop();
}
function _page($$payload) {
  const paragraphs = [
    "Hi there.",
    "I am a technical professional with over 15 years of experience in physics research, AI/ML, and software development. Currently, I lead technical development at Delfi Labs as CTO.",
    "I am also a musician, frequent traveler, whisky collector, and hobbyist photographer.",
    "Feel free to take a look around."
  ];
  let currentParagraph = 0;
  const each_array = ensure_array_like(paragraphs);
  head($$payload, ($$payload2) => {
    $$payload2.title = `<title>Will Lunden</title>`;
    $$payload2.out += `<meta name="description" content="Will Lunden Home Page">`;
  });
  Navbar($$payload, { activePage: "home" });
  $$payload.out += `<!----> <div class="m-6 flex min-h-screen flex-col items-center justify-center text-center"><h1 class="mb-4 text-4xl my-name"><i class="fa fa-flask" aria-hidden="true"></i> Will Lunden, PhD</h1> <!--[-->`;
  for (let index = 0, $$length = each_array.length; index < $$length; index++) {
    let paragraph = each_array[index];
    if (index <= currentParagraph) {
      $$payload.out += "<!--[-->";
      Typewriter($$payload, { text: paragraph });
    } else {
      $$payload.out += "<!--[!-->";
    }
    $$payload.out += `<!--]-->`;
  }
  $$payload.out += `<!--]--> `;
  {
    $$payload.out += "<!--[!-->";
  }
  $$payload.out += `<!--]--></div> `;
  Socialbar($$payload);
  $$payload.out += `<!---->`;
}
export {
  _page as default
};
