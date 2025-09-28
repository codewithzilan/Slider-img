var sickPrimary = {
      autoplay: true,
      autoplaySpeed: 6000,
      slidesToShow: 2,
      slidesToScroll: 1,
      speed: 2500,
      cssEase: 'cubic-bezier(.84, 0, .08, .99)',
      asNavFor: '.text-slider',
      centerMode: true,
      prevArrow: $('.prev'),
      nextArrow: $('.next')
}

var sickSecondary = {
      autoplay: true,
      autoplaySpeed: 6000,
      slidesToShow: 1,
      slidesToScroll: 1,
      speed: 2500,
      cssEase: 'cubic-bezier(.84, 0, .08, .99)',
      asNavFor: '.image-slider',
      prevArrow: $('.prev'),
      nextArrow: $('.next')
}

jQuery(document).ready(function($){
    $('.image-slider').slick(sickPrimary);
    $('.text-slider').slick(sickSecondary);
});