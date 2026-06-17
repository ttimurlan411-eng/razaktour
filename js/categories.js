(function () {
  var grid = document.getElementById('categoryPageGrid');
  if (!grid) return;

  function observeCategories() {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) entry.target.classList.add('is-visible');
        });
      },
      { threshold: 0.16 }
    );
    var cards = grid.querySelectorAll('.reveal');
    for (var i = 0; i < cards.length; i++) {
      observer.observe(cards[i]);
    }
  }

  var checkExisting = setInterval(function () {
    if (grid.children.length > 0 && grid.querySelector('.reveal')) {
      clearInterval(checkExisting);
      observeCategories();
    }
    if (grid.querySelector('.empty-state')) {
      clearInterval(checkExisting);
    }
  }, 100);
})();
