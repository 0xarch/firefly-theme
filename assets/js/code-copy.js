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
    const copyLabel = (CFG.i18n && CFG.i18n.copy) || "copy";
    btn.innerHTML = CFG.copyIcon;
    btn.setAttribute("aria-label", copyLabel);
    btn.title = copyLabel;
    btn.addEventListener("click", function () {
      const code = pre.querySelector("code");
      const text = code ? code.textContent : pre.textContent;
      navigator.clipboard.writeText(text).then(function () {
        const copiedLabel = (CFG.i18n && CFG.i18n.copied) || "copied";
        btn.setAttribute("aria-label", copiedLabel);
        btn.title = copiedLabel;
        btn.classList.add("copied");
        setTimeout(function () {
          btn.setAttribute("aria-label", copyLabel);
          btn.title = copyLabel;
          btn.classList.remove("copied");
        }, 1500);
      });
    });
    wrapper.appendChild(btn);
  });
}


export { initCodeCopy };
