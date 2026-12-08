// Project filters: show only the cards whose data-tracks include the chosen track.
(function () {
  const buttons = document.querySelectorAll('.filter');
  const cards = document.querySelectorAll('#projects .card');
  const note = document.getElementById('results-note');

  function apply(track) {
    let shown = 0;
    cards.forEach(function (card) {
      const match = track === 'all' || card.dataset.tracks.split(' ').indexOf(track) !== -1;
      card.hidden = !match;
      if (match) shown += 1;
    });
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.filter === track));
    });
    const label = track === 'all' ? 'all ' + shown + ' projects' : shown + (shown === 1 ? ' project' : ' projects');
    note.textContent = 'Showing ' + label;
  }

  // Keep the counts on the buttons in step with the cards.
  buttons.forEach(function (b) {
    const t = b.dataset.filter;
    const n = t === 'all' ? cards.length
      : Array.prototype.filter.call(cards, function (c) { return c.dataset.tracks.split(' ').indexOf(t) !== -1; }).length;
    const badge = b.querySelector('.filter-count');
    if (badge) badge.textContent = n;
  });

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { apply(b.dataset.filter); });
  });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
