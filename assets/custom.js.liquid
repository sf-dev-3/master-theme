// Footer Links Start
function toggleFooterLinks() {
  const footerOuterCont = document.querySelector('.footer_outer_cont');
  const footerLinkDiv = document.querySelector('.footer_link_div');

  footerOuterCont.addEventListener('click', function() {
    if (footerLinkDiv.classList.contains('expand')) {
      // Collapse the div
      footerLinkDiv.style.maxHeight = '0px';
      footerLinkDiv.classList.remove('expand');
    } else {
      // Expand the div - set max-height dynamically based on scrollHeight
      footerLinkDiv.style.maxHeight = footerLinkDiv.scrollHeight + 'px';
      footerLinkDiv.classList.add('expand');
    }
  });
}
document.addEventListener('DOMContentLoaded', toggleFooterLinks);
// Footer Links End

// Footer General FAQs Start

document.addEventListener("DOMContentLoaded", function () {
  const faqItems = document.querySelectorAll(".faq");
  faqItems.forEach(function (item) {
    const question = item.querySelector(".question");
    const answer = item.querySelector(".answer");
    question.addEventListener("click", function () {
      faqItems.forEach(function (faqItem) {
        if (faqItem !== item) {
          faqItem.querySelector(".answer").style.display = "none";
          faqItem.querySelector(".question").classList.remove("open");
        }
      });
      if (answer.style.display === "block") {
        answer.style.display = "none";
        question.classList.remove("open");
      } else {
        answer.style.display = "block";
        question.classList.add("open");
      }
    });
  });
});


// Footer General FAQs End
// Product Specification Start

document.addEventListener("DOMContentLoaded", function () {
  const helpTooltips = document.querySelectorAll(".spec_ul li");
  helpTooltips.forEach(function (tooltip) {
    const tooltipText = tooltip.getAttribute("data-tooltip");
    const tooltipBox = document.createElement("div");
    tooltipBox.classList.add("tooltip-box");
    tooltipBox.textContent = tooltipText;
    tooltip.appendChild(tooltipBox);
  });
});


// Product Specification End
// Prototype T&C Start

$(document).ready(function () {
  $("#tnc_link").on("click", function (event) {
    event.preventDefault();
    var targetId = "tnc";
    var additionalScroll = 100;
    var targetPosition = $("#" + targetId).offset().top - additionalScroll;
    $("html, body").animate({
      scrollTop: targetPosition
    }, 1000);
  });
});

function toggleTnc() {
  var outerCont = document.getElementById("TncOuterDiv");
  outerCont.classList.toggle("active");

  var linkDiv = document.getElementById("TncInnerDiv");
  var style = window.getComputedStyle(linkDiv);

  if (style.display === "block") {
    linkDiv.style.opacity = "0";
    setTimeout(function () {
      linkDiv.style.display = "none";
    }, 500);
  } else {
    linkDiv.style.display = "block";
    setTimeout(function () {
      linkDiv.style.opacity = "1";
    }, 50);
  }
}

// Prototype T&C End
// Automatic Filename as ALT tag Start

function updateAltAttribute() {
    var images = document.getElementsByTagName('img');
    for (var i = 0; i < images.length; i++) {
        var image = images[i];
        var src=image.src;
        var filename = src.split('/').pop().split('#')[0].split('?')[0];
      // if (image.alt == blank){
      //   image.alt = filename;
      // }
    }
}
document.addEventListener("DOMContentLoaded", updateAltAttribute);

// Automatic Filename as ALT tag End


function check_alt(color_image, data_id) {
  $('.product__thumb-item').hide();
  $('.product__thumb-item img').each(function(){
    var alt_val = $(this).attr('alt');
    if(alt_val.indexOf(color_image) !== -1){
      $(this).parents('.product__thumb-item').css('display', 'inline-block');
    }
  });
  // if($('.product__thumb-item img').attr('alt').indexOf(color_image) !== -1){
  //   $('img[alt="'+color_image+'"]').parents('.product__thumb-item').css('display', 'inline-block');
  // }
  $('.product__thumb-item img').each(function () {
    let alt = $(this).attr('alt') || '';
    if (alt.includes(color_image)) {
        $(this).closest('.product__thumb-item').css('display', 'inline-block');
    }
  });
  var visibleElementsCount = $('.product__thumb-item:visible').length;
  if (visibleElementsCount > 8) {
    $('.product__thumb-arrow').show();
    $('.product__thumbs--scroller').addClass('add_padding');
  }
  $('#'+data_id).show().siblings().hide();
  $('.product_specification .custom-content[data-element="'+data_id+'"]').css('display', 'flex').siblings().hide();
}

$(document).on('click', '.variant-input', function(){
  var color_image = $(this).attr('data-value'),
    data_id = $(this).attr('data-id');
  check_alt(color_image, data_id);
});

$(window).on('load', function(){
  var color_image = $('.variant__input--color-swatch:checked').parents('.variant-input').attr('data-value'),
    data_id = $('.variant__input--color-swatch:checked').parents('.variant-input').attr('data-id');
  check_alt(color_image, data_id);
});

$(".product-image-main").on('click touchstart', function() {
  var alt_img = $(this).parents('.product-main-slide').next().find('img').attr('alt');
  $('.variant-input').each( function() {
    var var_val = $(this).find('input').val();
    console.log(alt_img.indexOf(var_val));
    if ( alt_img.indexOf(var_val) != -1) {
      $(this).find('input').trigger('click');
    }
  })
});

/* variation sold out product start */
const container = document.getElementById('prod_var_cont');
    const soldItems = document.querySelectorAll('.sold');

    soldItems.forEach(function(item) {
        container.appendChild(item); // This moves the item to the end of the container
    });
/* variation sold out product end */