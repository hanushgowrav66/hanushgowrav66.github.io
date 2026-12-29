(function () {
  var photos = window.PHOTOS || [], grid = document.getElementById('grid'),
      view = document.getElementById('view'), big = view.querySelector('img'), at = 0;
  function show(i) {
    at = (i + photos.length) % photos.length;
    big.src = photos[at].src;
    big.alt = photos[at].alt || 'Photograph';
  }
  photos.forEach(function (p, i) {
    var b = document.createElement('button'), img = document.createElement('img');
    b.type = 'button';
    img.src = p.src; img.alt = p.alt || 'Photograph'; img.loading = 'lazy';
    if (p.w) { img.width = p.w; img.height = p.h; }
    b.appendChild(img);
    b.addEventListener('click', function () { show(i); view.showModal(); });
    grid.appendChild(b);
  });
  view.addEventListener('click', function (e) {
    var step = e.target.getAttribute('data-step');
    if (e.target === view || step === '0') view.close();
    else if (step) show(at + Number(step));
  });
  view.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });
})();
