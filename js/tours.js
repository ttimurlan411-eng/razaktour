(function () {
  var urlParams = new URLSearchParams(window.location.search);
  var categoryParam = urlParams.get('category');

  if (categoryParam) {
    state.activeCategory = categoryParam;
  }

  var searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      var q = this.value.toLowerCase().trim();
      var cards = document.querySelectorAll('.tour-card');
      for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        var title = (card.querySelector('h3')?.textContent || '').toLowerCase();
        var desc = (card.querySelector('.tour-description')?.textContent || '').toLowerCase();
        var visible = !q || q.length < 2 || title.includes(q) || desc.includes(q);
        card.style.display = visible ? '' : 'none';
      }
    });
  }
})();
