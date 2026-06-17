(function () {
  const slider = document.getElementById('testimonialSlider');
  if (!slider) return;

  let isDown = false;
  let startX;
  let scrollLeft;

  slider.addEventListener('mousedown', function (e) {
    isDown = true;
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
    slider.style.cursor = 'grabbing';
  });

  slider.addEventListener('mouseleave', function () {
    isDown = false;
    slider.style.cursor = 'grab';
  });

  slider.addEventListener('mouseup', function () {
    isDown = false;
    slider.style.cursor = 'grab';
  });

  slider.addEventListener('mousemove', function (e) {
    if (!isDown) return;
    e.preventDefault();
    var x = e.pageX - slider.offsetLeft;
    slider.scrollLeft = scrollLeft - (x - startX) * 1.5;
  });

  slider.addEventListener('touchstart', function (e) {
    startX = e.touches[0].pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
  }, { passive: true });

  slider.addEventListener('touchmove', function (e) {
    var x = e.touches[0].pageX - slider.offsetLeft;
    slider.scrollLeft = scrollLeft - (x - startX) * 1.5;
  }, { passive: true });

  var faqItems = document.querySelectorAll('.faq-item');
  for (var i = 0; i < faqItems.length; i++) {
    (function (item) {
      var question = item.querySelector('.faq-question');
      if (question) {
        question.addEventListener('click', function () {
          item.classList.toggle('is-open');
        });
      }
    })(faqItems[i]);
  }
})();
