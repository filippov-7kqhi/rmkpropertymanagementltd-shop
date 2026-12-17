(function () {
  'use strict';

  // Mobile menu
  var toggle = document.getElementById('menu-toggle');
  var menu = document.getElementById('mobile-menu');

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
    menu.classList.toggle('hidden', !open);
  }

  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  menu.addEventListener('click', function (event) {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 768px)').addEventListener('change', function (event) {
    if (event.matches) setMenu(false);
  });

  // Legal dialogs (Esc is handled by the browser)
  document.querySelectorAll('[data-dialog]').forEach(function (button) {
    button.addEventListener('click', function () {
      var dialog = document.getElementById(button.getAttribute('data-dialog'));
      dialog.showModal();
      dialog.scrollTop = 0;
      document.body.classList.add('dialog-open');
    });
  });
  document.querySelectorAll('dialog.legal').forEach(function (dialog) {
    dialog.addEventListener('close', function () {
      document.body.classList.remove('dialog-open');
    });
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog || event.target.closest('[data-close]')) dialog.close();
    });
  });

  // Copy the postal address
  var copyButton = document.getElementById('copy-address');
  var copyStatus = document.getElementById('copy-status');
  copyButton.addEventListener('click', function () {
    var text = document.getElementById('postal-address').innerText.trim();
    var failed = function () {
      copyStatus.textContent = 'Copying did not work. Please select the address and copy it.';
    };
    if (!navigator.clipboard) { failed(); return; }
    navigator.clipboard.writeText(text).then(function () {
      copyStatus.textContent = 'Address copied.';
    }, failed);
  });

  // Copyright year
  document.getElementById('year').textContent = String(new Date().getFullYear());
})();
