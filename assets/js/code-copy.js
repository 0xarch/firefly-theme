// Copy button on markdown code blocks.
import { CFG, $$ } from "./core.js";

function initCodeCopy(root) {
  $$(".markdown pre", root).forEach(function (pre) {
    if (pre.dataset.copy) return;
    // mermaid blocks are rendered from their own innerHTML by the diagram
    // runtime; a copy button inside would corrupt the source
    if (pre.classList.contains("mermaid")) return;
    pre.dataset.copy = "1";
    const wrapper = document.createElement("div");
    wrapper.className = "code-block";
    pre.before(wrapper);
    wrapper.appendChild(pre);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "code-copy";
    btn.textContent = (CFG.i18n && CFG.i18n.copy) || "copy";
    btn.addEventListener("click", function () {
      const code = pre.querySelector("code");
      const text = code ? code.textContent : pre.textContent;
      navigator.clipboard.writeText(text).then(function () {
        btn.textContent = (CFG.i18n && CFG.i18n.copied) || "copied";
        setTimeout(function () { btn.textContent = (CFG.i18n && CFG.i18n.copy) || "copy"; }, 1500);
      });
    });
    wrapper.appendChild(btn);
  });
}


export { initCodeCopy };
