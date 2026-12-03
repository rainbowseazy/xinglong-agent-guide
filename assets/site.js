/* 复制例句：优先 clipboard，失败回退 execCommand。必须是用户点击触发。 */
(function () {
  "use strict";

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function flash(btn, ok) {
    var old = btn.textContent;
    btn.textContent = ok ? "已复制" : "复制失败";
    btn.classList.toggle("done", ok);
    window.setTimeout(function () {
      btn.textContent = old;
      btn.classList.remove("done");
    }, 1600);
  }

  document.addEventListener("click", function (ev) {
    var btn = ev.target.closest ? ev.target.closest("[data-copy]") : null;
    if (!btn) return;
    var text = btn.getAttribute("data-copy") || "";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { flash(btn, true); },
        function () { flash(btn, fallbackCopy(text)); }
      );
    } else {
      flash(btn, fallbackCopy(text));
    }
  });
})();
