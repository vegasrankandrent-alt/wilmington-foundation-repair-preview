(function () {
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('main-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Close' : 'Menu';
    });
  }

  // Estimate forms with no Web3Forms key yet: send nothing, say so, and open the phone link.
  document.querySelectorAll('form[data-unconnected]').forEach(function (form) {
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    form.querySelector('button').addEventListener('click', function () {
      if (!form.reportValidity()) return;
      form.querySelector('.form-status').textContent = 'Your request was not sent. Online requests open soon. For now, please call.';
      window.location.href = form.getAttribute('data-unconnected');
    });
  });
})();
