/**
 * The inline scripts of the NINA pages, ported 1:1 (behaviour kept), with the form posts
 * pointed at WordPress (admin-ajax) instead of NINA's ajax/*.php files.
 */
(function ($) {
  'use strict';

  // ---- Home slider (jssor), same options as NINA ----
  window.jssor_1_slider_init = function () {
    if (!document.getElementById('jssor_1') || typeof $JssorSlider$ === 'undefined') return;
    var options = {
      $AutoPlay: true,
      $SlideshowOptions: { $Class: $JssorSlideshowRunner$, $Transitions: [{ $Duration: 1349, $Opacity: 2 }], $TransitionsOrder: 1 },
      $ArrowNavigatorOptions: { $Class: $JssorArrowNavigator$ },
      $BulletNavigatorOptions: { $Class: $JssorBulletNavigator$ }
    };
    var slider = new $JssorSlider$('jssor_1', options);
    function ScaleSlider() {
      var refSize = slider.$Elmt.parentNode.clientWidth;
      if (refSize) { slider.$ScaleWidth(Math.min(refSize, 2000)); } else { window.setTimeout(ScaleSlider, 30); }
    }
    ScaleSlider();
    $Jssor$.$AddEvent(window, 'load', ScaleSlider);
    $Jssor$.$AddEvent(window, 'resize', ScaleSlider);
    $Jssor$.$AddEvent(window, 'orientationchange', ScaleSlider);
  };
  window.jssor_1_slider_init();

  $(document).ready(function () {
    // ---- Booking box "Đăng ký đặt xe" ----
    $('#form-datxe .btn-submit').click(function () {
      var ok = true;
      if ($('#loaixe-newsletter').val() == 0) { $('.error-loaixe').text('Chưa chọn loại xe cần thuê'); ok = false; } else { $('.error-loaixe').text(''); }
      if ($('#ten-newsletter').val() == '') { $('.error-name').text('Bạn chưa nhập họ tên'); ok = false; } else { $('.error-name').text(''); }
      if ($('#dienthoai-newsletter').val() == '') { $('.error-email').text('Bạn chưa nhập số điện thoại'); ok = false; } else { $('.error-email').text(''); }
      if ($('#ngaydi-newsletter').val() == '' || $('#ngayve-newsletter').val() == '') { $('.error-time').text('Bạn chưa chọn ngày đi hoặc ngày về'); ok = false; } else { $('.error-time').text(''); }
      if (!ok) return;
      $.post(cxForms.ajax, $('#form-datxe').serialize() + '&action=cx_datxe&nonce=' + cxForms.nonce, function (result) {
        if (String(result).trim() == '0') { alert('Đăng ký thành công !'); $('#form-datxe')[0].reset(); }
        else { alert('Đăng ký không thành công . Vui lòng thử lại !'); }
      });
    });

    // ---- News ticker + video switcher on the home page ----
    if ($('#slick-tintuc').length && $.fn.slick) {
      $('#slick-tintuc').slick({ slidesToShow: 3, slidesToScroll: 1, autoplay: true, autoplaySpeed: 3000, infinite: true, dots: false, arrows: false, vertical: true });
    }
    $('.video_lienquan img').click(function () {
      $('.video_home iframe').attr('src', 'https://www.youtube.com/embed/' + $(this).attr('data-link'));
    });

    // ---- Product gallery thumbnails (car pages) ----
    if ($('#owl-demo22').length && $.fn.owlCarousel) {
      $('#owl-demo22').owlCarousel({ nav: true, items: 4, navText: ['', ''], autoplay: true, autoplayTimeout: 3000, loop: false, autoplayHoverPause: true, smartSpeed: 1000, dots: false });
    }

    // ---- Footer newsletter ----
    $('.form_tin button').click(function () {
      var email = $('#name_tk').val();
      if (email == '') { alert('Bạn chưa nhập email'); $('#name_tk').focus(); return false; }
      if (typeof check_email === 'function' && !check_email(email)) { alert('Email không hợp lệ'); $('#name_tk').focus(); return false; }
      $.post(cxForms.ajax, { action: 'cx_newsletter', nonce: cxForms.nonce, dknhantin: email }, function (result) {
        result = String(result).trim();
        if (result == '0') { alert('Đăng ký thành công !'); $('.form_tin')[0].reset(); }
        else if (result == '1') { alert('Email đã được đăng ký !'); $('.form_tin')[0].reset(); }
        else { alert('Đăng ký không thành công . Vui lòng thử lại !'); }
      });
    });

    // ---- Equal-height footer columns + floating support buttons ----
    var height = 0;
    setTimeout(function () {
      $('.height').each(function () { if ($(this).height() > height) { height = $(this).height(); } });
      $('.height').height(height);
    }, 100);
    $('.support-content').hide();
    $('a.btn-support').click(function (e) { e.stopPropagation(); $('.support-content').slideToggle(); });
    $('.support-content').click(function (e) { e.stopPropagation(); });
    $(document).click(function () { $('.support-content').slideUp(); });

    // ---- Back to top ----
    function totop(state) { var b = $('#back_to_top'); b.removeClass('off on'); b.addClass(state); }
    $(window).scroll(function () {
      var b = $(this).scrollTop(), c = $(this).height();
      totop((b > 0 ? b + c / 2 : 1) < 1e3 ? 'off' : 'on');
    });
    $(document).on('click', '#back_to_top', function (e) {
      e.preventDefault();
      $('body,html').animate({ scrollTop: 0 }, $(window).scrollTop() / 3, 'linear');
    });
  });

  // ---- Contact form validation (NINA js_submit12) ----
  window.js_submit12 = function () {
    var need = [['ten', 'Nhập họ tên'], ['diachi', 'Nhập địa chỉ'], ['dienthoai', 'Nhập số điện thoại'], ['email', 'Nhập email'], ['noidung', 'Nhập nội dung'], ['captcha', 'Nhập mã xác nhận']];
    for (var i = 0; i < need.length; i++) {
      var el = document.getElementById(need[i][0]);
      if (el && $.trim(el.value) == '') { alert(need[i][1]); el.focus(); return false; }
    }
    var em = document.getElementById('email');
    if (em && typeof check_email === 'function' && !check_email(em.value)) { alert('Email không hợp lệ'); em.focus(); return false; }
    document.frm.submit();
  };

  // ---- Facebook SDK (fanpage box + comments tab), as on NINA ----
  (function (d, s, id) {
    var js, fjs = d.getElementsByTagName(s)[0];
    if (d.getElementById(id)) return;
    js = d.createElement(s); js.id = id; js.async = true;
    js.src = 'https://connect.facebook.net/vi_VN/sdk.js#xfbml=1&version=v19.0';
    fjs.parentNode.insertBefore(js, fjs);
  }(document, 'script', 'facebook-jssdk'));
})(jQuery);
