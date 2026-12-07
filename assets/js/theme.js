// best wrapper alive

(function () {
  // grab the root element
  var root = document.documentElement;

  // load saved choice
  var saved = null;
  try {
    saved = localStorage.getItem("theme");
  } catch (e) {}
  if (saved) root.setAttribute("data-theme", saved);

  // current theme
  function current() {
    return (
      root.getAttribute("data-theme") ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    );
  }

  // wait for the page
  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("theme-toggle");

    function label() {
      var on = current() === "dark";
      btn.textContent = on ? "jack out" : "jack in";
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    }
    label();

    // if nobody picked a theme the label follows the system too
    var dark = matchMedia("(prefers-color-scheme: dark)");
    if (dark.addEventListener) dark.addEventListener("change", function () {
      if (!root.getAttribute("data-theme")) label();
    });

    btn.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      label();
    });
  });
})();

// code blocks scroll sideways on a phone. tabindex lets keyboard users
// focus one and scroll it with the arrow keys too
document.querySelectorAll("pre").forEach(function (pre) {
  pre.tabIndex = 0;
  pre.setAttribute("aria-label", "Code example");
});
