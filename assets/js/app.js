/* Dreamline Account Merge Console - documentation site behaviour */
(function () {
  'use strict';

  // ---- Mobile sidebar ----
  var menuBtn = document.querySelector('.menu-btn');
  var sidebar = document.querySelector('.sidebar');
  if (menuBtn && sidebar) {
    menuBtn.addEventListener('click', function () {
      sidebar.classList.toggle('open');
    });
    sidebar.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { sidebar.classList.remove('open'); }
    });
  }

  // ---- Copy buttons for code blocks ----
  document.querySelectorAll('.code').forEach(function (block) {
    var btn = block.querySelector('.copy');
    var pre = block.querySelector('pre');
    if (!btn || !pre) { return; }
    btn.addEventListener('click', function () {
      var text = pre.innerText;
      var done = function () {
        btn.textContent = 'Copied';
        btn.classList.add('done');
        setTimeout(function () { btn.textContent = 'Copy'; btn.classList.remove('done'); }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'absolute';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch (err) { btn.textContent = 'Select and copy'; }
        document.body.removeChild(ta);
      }
    });
  });

  // ---- Documentation search (local, no network) ----
  var input = document.getElementById('docSearch');
  var results = document.getElementById('searchResults');
  var index = window.DOC_INDEX || [];

  if (input && results) {
    input.addEventListener('input', function () {
      var q = input.value.trim().toLowerCase();
      results.innerHTML = '';
      if (q.length < 2) { return; }
      var hits = index.filter(function (item) {
        return (item.title + ' ' + item.keywords + ' ' + item.url).toLowerCase().indexOf(q) !== -1;
      }).slice(0, 8);
      if (!hits.length) { results.textContent = 'No page matches "' + q + '".'; return; }
      var list = document.createElement('div');
      hits.forEach(function (hit) {
        var a = document.createElement('a');
        a.href = hit.url;
        a.textContent = hit.title;
        a.style.cssText = 'display:block;padding:4px 0;color:#1d4ed8;text-decoration:none;font-size:13px;';
        list.appendChild(a);
      });
      results.appendChild(list);
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { input.value = ''; results.innerHTML = ''; }
    });
  }

  // ---- Highlight the active sidebar link ----
  var here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.sidebar a').forEach(function (a) {
    var href = a.getAttribute('href') || '';
    if (href === here || (here === 'index.html' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
  // ---- Lightbox for screenshots ----
  var lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = '<button class="lightbox-close" aria-label="Close">&times;</button><img src="" alt="">';
  document.body.appendChild(lightbox);
  var lightboxImg = lightbox.querySelector('img');
  var lightboxClose = lightbox.querySelector('.lightbox-close');

  function closeLightbox() { lightbox.classList.remove('open'); }
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLightbox(); });

  document.querySelectorAll('figure img').forEach(function (img) {
    img.addEventListener('click', function () {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('open');
    });
  });
})();
