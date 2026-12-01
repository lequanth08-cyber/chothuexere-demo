
$(document).ready(function(e) {
  ddsmoothmenu.init({
            mainmenuid: "smoothmenu1", //menu DIV id
            orientation: 'h', //Horizontal or vertical menu: Set to "h" or "v"
            classname: 'ddsmoothmenu', //class added to menu's outer DIV
            //customtheme: ["#1c5a80", "#18374a"],
            contentsource: "markup" //"markup" or ["container_id", "path_to_menu_file"]
          })
  $(".img_capcha").click(function() {
    $(this).attr("src","captcha/captcha.php?"+(new Date()).getTime());
  });
  $('nav#menu').mmenu({
    extensions  : [ 'effect-slide-menu', 'pageshadow' ],
    searchfield : true,
    counters  : true,
    navbar    : {
      title   : 'Menu'
    },
    navbars   : [
    {
      position  : 'top',
      content   : [ 'searchfield' ]
    }, {
      position  : 'top',
      content   : [
      'prev',
      'title',
      'close'
      ]
    }
    ]
  });
});
$(document).ready(function() {
  var heaigt_header = $('.header').height();
  $(window).bind("scroll", function () {
    var cach_top = $(window).scrollTop();
    if (cach_top >= heaigt_header) {
      if (!$('#main_menu .box_menu').hasClass('fix_head')) {
        $('#main_menu .box_menu').addClass('fix_head');
      }
    } else {
      $('#main_menu .box_menu').removeClass('fix_head');
    }
  });
});
new WOW().init();

$(document).ready(function() {
  $('.form_timkiem').submit(function(event) {
    var keywords = $('.timkiem').val();
    if(keywords=='')
    {
      alert('Bạn chưa nhập từ khóa cần tìm . ');
    } 
    else 
    {

      window.location.href = 'tim-kiem&keyword='+keywords+'.html';
    }
    return false;
  });
});

$(document).ready(function() {
  var owl = $(".owl-service");
  owl.owlCarousel({
    responsive:{
      0:{
        items:1,
      },
      450:{
        items:1,
      },
      600:{
        items:2,
      },
      767:{
        items:2,
      },
      992:{
        items:3,
      },
      1200:{
        items:3,
      }
    },
    nav:true,
    navText:["",""],
    autoplay:true,
    autoplayTimeout: 3000,
    loop:false,
    autoplayHoverPause:true,
    smartSpeed:3000,
    dots:false
  });
  var owl = $("#owl-service-l");
  owl.owlCarousel({
    responsive:{
      0:{
        items:1,
      },
      500:{
        items:2,
      },
      600:{
        items:2,
      },
      767:{
        items:3,
      },
      992:{
        items:4,
      },
      1200:{
        items:4,
      }
    },
    nav:true,
    navText:["",""],
    autoplay:true,
    autoplayTimeout: 3000,
    loop:false,
    autoplayHoverPause:true,
    smartSpeed:3000,
    dots:false
  });
  var owl = $("#owl-video");
  owl.owlCarousel({
    responsive:{
      0:{
        items:3,
      },
      500:{
        items:2,
      },
      600:{
        items:2,
      },
      767:{
        items:3,
      },
      992:{
        items:3,
      },
      1200:{
        items:3,
      }
    },
    nav:true,
    navText:["",""],
    autoplay:true,
    autoplayTimeout: 3000,
    loop:false,
    autoplayHoverPause:true,
    smartSpeed:1000,
    dots:false
  });
  var owl = $("#owl-ykien");
  owl.owlCarousel({
    responsive:{
      0:{
        items:1,
      },
      500:{
        items:1,
      },
      600:{
        items:1,
      },
      767:{
        items:2,
      },
      992:{
        items:2,
      },
      1200:{
        items:2,
      }
    },
    nav:false,
    navText:["",""],
    autoplay:true,
    autoplayTimeout: 3000,
    loop:false,
    autoplayHoverPause:true,
    smartSpeed:1000,
    dots:true
  });
  var owl = $("#owl-dt");
  owl.owlCarousel({
    responsive:{
      0:{
        items:2,
      },
      500:{
        items:3,
      },
      600:{
        items:4,
      },
      767:{
        items:6,
      },
      992:{
        items:6,
      },
      1200:{
        items:7,
      }
    },
    nav:true,
    navText:["",""],
    autoplay:true,
    autoplayTimeout: 3000,
    loop:false,
    autoplayHoverPause:true,
    smartSpeed:1000,
    dots:false
  });
});
