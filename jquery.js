$(document).ready(function () {
  var owl = $(".owl-carousel").owlCarousel({
    loop: true,
    margin: 16,
    nav: false,
    dots: false,
    autoplay: true,
    autoplayTimeout: 3000,
    smartSpeed: 800,
    responsive: {
      0:    { items: 1 },
      768:  { items: 2 },
      1200: { items: 3 }
    }
  });


  $(".arrow-btn.prev").on("click", function (e) {
    e.preventDefault();
    owl.trigger("prev.owl.carousel");
  });

  $(".arrow-btn.next").on("click", function (e) {
    e.preventDefault();
    owl.trigger("next.owl.carousel");
  });
});