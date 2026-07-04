document.addEventListener('DOMContentLoaded', function () {
  var dots = document.querySelectorAll('.hero-dots .dot');
  var current = 0;

  function activateDot(index) {
    dots.forEach(function (dot, i) {
      dot.classList.toggle('active', i === index);
    });
  }

  dots.forEach(function (dot, index) {
    dot.addEventListener('click', function () {
      current = index;
      activateDot(current);
    });
  });

  setInterval(function () {
    current = (current + 1) % dots.length;
    activateDot(current);
  }, 3500);

  var cartBtn = document.querySelector('.cart-btn');
  var cartCount = document.querySelector('.cart-count');
  var count = 0;

  if (cartBtn && cartCount) {
    cartBtn.addEventListener('click', function () {
      count++;
      cartCount.textContent = count;
    });
  }

  var searchInput = document.querySelector('.search-bar input');
  var searchBtn = document.querySelector('.search-bar button');

  function doSearch() {
    var term = searchInput.value.trim();
    if (term) {
      alert('Searching for: ' + term);
    }
  }

  if (searchBtn) {
    searchBtn.addEventListener('click', doSearch);
  }
  if (searchInput) {
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') doSearch();
    });
  }
});
(function () {

    const menuBtn = document.getElementById("menuToggle");
    const mobileNav = document.getElementById("mobileNav");
    const icon = menuBtn.querySelector("i");

    menuBtn.addEventListener("click", function (e) {

        e.stopPropagation();

        mobileNav.classList.toggle("open");

        if (mobileNav.classList.contains("open")) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-times");
        } else {
            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");
        }

    });

    mobileNav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            mobileNav.classList.remove("open");

            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");

        });

    });

    document.addEventListener("click", function (e) {

        if (
            !mobileNav.contains(e.target) &&
            !menuBtn.contains(e.target)
        ) {

            mobileNav.classList.remove("open");

            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");

        }

    });

})();
