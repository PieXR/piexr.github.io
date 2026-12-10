document.documentElement.classList.add('js');

// Mobile menu button.
(function () {
  var btn = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (!btn || !nav) return;
  btn.hidden = false;
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
})();

// Spam-safe email: the address is stored reversed and built only after a click.
document.querySelectorAll('.js-email').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var rev = function (s) { return s.split('').reverse().join(''); };
    var addr = rev(btn.dataset.u) + '@' + rev(btn.dataset.d);
    var subject = btn.dataset.subject ? '?subject=' + encodeURIComponent(btn.dataset.subject) : '';
    var a = document.createElement('a');
    a.href = 'mailto:' + addr + subject;
    a.textContent = addr;
    a.className = 'email-link';
    btn.replaceWith(a);
    a.focus();
  });
});
