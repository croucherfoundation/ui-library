// Shared by the Rails hosts. Their existing account and search handlers stay in charge.
(function () {
  function setOpen(nav, open) {
    nav.classList.toggle("cf-menu-open", open);
    var toggle = nav.querySelector("button.menu");
    toggle.classList.toggle("menu--active", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    nav.querySelector(".links_container").classList.toggle("links_container--open", open);
    if (open) {
      nav.scrollTop = 0;
      toggle.focus({ preventScroll: true });
    }
  }

  document.addEventListener("click", function (event) {
    var nav = event.target.closest("nav.cf-mobile-nav");
    if (!nav) return;
    if (event.target.closest("button.menu")) {
      setOpen(nav, !nav.classList.contains("cf-menu-open"));
    } else if (event.target.closest(".cf-menu-tools button, .compact-utilities button, .close_icon")) {
      setOpen(nav, false);
    }
  });

  document.addEventListener("keydown", function (event) {
    var nav = event.target.closest("nav.cf-mobile-nav.cf-menu-open");
    if (!nav || event.defaultPrevented || window.matchMedia("(min-width: 1200px)").matches) return;
    if (event.key === "Escape") {
      if (event.target.closest(".room-theme-menu")) return;
      setOpen(nav, false);
      nav.querySelector("button.menu").focus();
    } else if (event.key === "Tab") {
      var controls = Array.from(nav.querySelectorAll("a[href], button:enabled")).filter(function (el) {
        return el.getClientRects().length > 0;
      });
      var first = controls[0], last = controls[controls.length - 1];
      if (event.target === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    }
  });
})();
