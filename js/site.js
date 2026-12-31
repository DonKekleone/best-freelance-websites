/* Design batch 1: mobile menu + accessible scrollable tables. Progressive enhancement only. */
(function () {
  document.documentElement.classList.add("js");

  // Mobile menu
  var btn = document.querySelector(".nav-toggle");
  var list = document.getElementById("primary-nav-links");
  if (btn && list) {
    var setOpen = function (open) {
      btn.setAttribute("aria-expanded", String(open));
      list.classList.toggle("is-open", open);
    };
    btn.addEventListener("click", function () {
      setOpen(btn.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        btn.focus();
      }
    });
    var mq = window.matchMedia("(min-width: 761px)");
    var onChange = function () { if (mq.matches) setOpen(false); };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
  }

  // Tables: wrap in a focusable, labelled scroll region and add a swipe hint on small screens
  var tables = document.querySelectorAll("table.compare");
  Array.prototype.forEach.call(tables, function (table, i) {
    if (table.parentNode && table.parentNode.classList && table.parentNode.classList.contains("table-scroll")) return;
    var wrap = document.createElement("div");
    wrap.className = "table-scroll";
    wrap.setAttribute("role", "region");
    wrap.setAttribute("tabindex", "0");
    var caption = table.querySelector("caption");
    if (caption) {
      if (!caption.id) caption.id = "table-caption-" + (i + 1);
      wrap.setAttribute("aria-labelledby", caption.id);
    } else {
      var heads = Array.prototype.map.call(table.querySelectorAll("thead th"), function (th) { return th.textContent.trim(); });
      wrap.setAttribute("aria-label", heads.length ? "Table: " + heads.join(", ") : "Table");
    }
    var hint = document.createElement("p");
    hint.className = "table-hint";
    hint.setAttribute("aria-hidden", "true");
    hint.textContent = "Swipe sideways to see all columns \u2192";
    table.parentNode.insertBefore(hint, table);
    table.parentNode.insertBefore(wrap, table);
    wrap.appendChild(table);
  });
})();
