// Clink n Glink – small site script
(function () {
  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Gentle reveal on scroll
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('is-in'); });
  }

  // Enquiry form (Web3Forms)
  var form = document.getElementById('enquiry-form');
  if (form) {
    var status = form.querySelector('.form-status');
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var key = form.querySelector('[name="access_key"]').value;
      if (!key || key.indexOf('YOUR_') === 0) {
        status.className = 'form-status err';
        status.textContent = 'The form is not connected yet. Please WhatsApp us on +91 80571 49695 or email eightworkers68@gmail.com.';
        return;
      }
      var btn = form.querySelector('button[type="submit"]');
      btn.disabled = true; btn.textContent = 'Sending...';
      var fd = new FormData(form);
      var cc = fd.get('country_code');
      if (cc) { fd.set('phone', cc + ' ' + (fd.get('phone') || '').trim()); fd.delete('country_code'); }
      fetch(form.action, { method: 'POST', body: fd, headers: { 'Accept': 'application/json' } })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (data && data.success) {
            form.reset();
            status.className = 'form-status ok';
            status.textContent = 'Thank you! Your enquiry has been sent. We will get back to you within 24 hours.';
          } else { throw new Error((data && data.message) || 'Error'); }
        })
        .catch(function () {
          status.className = 'form-status err';
          status.textContent = 'Sorry, something went wrong. Please WhatsApp us on +91 80571 49695 or email eightworkers68@gmail.com.';
        })
        .finally(function () { btn.disabled = false; btn.textContent = 'Send Enquiry'; });
    });
  }
})();
