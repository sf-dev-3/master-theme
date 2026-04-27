const details = document.querySelectorAll('.faq_tab-control');
details.forEach((targetDetail) => {
  targetDetail.addEventListener('click', () => {
    details.forEach((detail) => {
      if (detail !== targetDetail) {
        detail.removeAttribute('open');
      }
    });
  });
});
const controls = document.querySelectorAll('.faq_tab-control');
let faqImg = document.querySelector('.faq_imgs');
const imgs = ['',
  '',
  '',
  '',
  ''
];
faqImg.style.background = 'url(${imgs[0]}) no-repeat center center';
for (let i = 0; i < controls.length; i++) {
  controls[i].addEventListener('click', () => {
    faqImg.style.background = 'url(${imgs[i]}) no-repeat center center';
  });
}