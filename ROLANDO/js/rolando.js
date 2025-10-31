/*const slides = document.querySelectorAll(".article .slide");
const defiles = document.querySelectorAll(".accroche .slide");
let imageIndex = 0;
let textIndex = 0;

function showNextImage() {
  slides[imageIndex].classList.remove("active");
  imageIndex = (imageIndex + 1) % slides.length;
  slides[imageIndex].classList.add("active");
}

function showNextText() {
  defiles[textIndex].classList.remove("active");
  textIndex = (textIndex + 1) % defiles.length;
  defiles[textIndex].classList.add("active");
}

setInterval(() => {
  showNextImage();
  showNextText();
}, 3000);

slides.forEach((slide) => {
  slide.addEventListener("click", () => {});
});*/

var swiper = new Swiper(".news-cont", {
  spaceBetween: 18,
  loop: true,
  centeredSlides: true,
  speed: 800,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    568: {
      slidesPerView: 2,
    },
    768: {
      slidesPerView: 2,
    },
  },
});

function afficherMessage(texte) {
  const message = document.createElement("div");
  message.textContent = texte;
  message.classList.add("message");
  document.body.appendChild(message);

  requestAnimationFrame(() => message.classList.add("show"));

  setTimeout(() => {
    message.classList.remove("show");
    setTimeout(() => message.remove(), 200);
  }, 2000);
}

const boutons = document.querySelectorAll(".btn");
boutons.forEach((btn) => {
  btn.addEventListener("click", () => {
    afficherMessage("Produit ajouté au panier!");
  });
});
