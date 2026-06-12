import { gsap } from 'gsap';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';

gsap.registerPlugin(MorphSVGPlugin);

const $wrapper = $('.pasta-feature-wrapper');
if (!$wrapper.length) {
  console.warn('pasta-feature-wrapper not found');
}

function pastafarfalle() {
  $(".main-1").css("opacity", 1);
  $(".main-2").css("opacity", 1);
  $(".main-3").css("opacity", 0);
  gsap.to("svg .main-2", { duration: 0.6, ease: "expo.out", morphSVG: "#far-2" });
  gsap.to("svg .main-1", { duration: 0.6, ease: "expo.out", morphSVG: "#far-1" });
}

function pastaspaghetti() {
  $(".main-1").css("opacity", 1);
  $(".main-2").css("opacity", 1);
  $(".main-3").css("opacity", 1);
  gsap.to(".main-1", { duration: 0.6, ease: "expo.out", morphSVG: "#spa-1" });
  gsap.to(".main-2", { duration: 0.6, ease: "expo.out", morphSVG: "#spa-2" });
  gsap.to(".main-3", { duration: 0.6, ease: "expo.out", morphSVG: "#spa-3" });
}

function pastafusilli() {
  $(".main-1").css("opacity", 1);
  $(".main-2").css("opacity", 0);
  $(".main-3").css("opacity", 1);
  gsap.to(".main-3", { duration: 0.6, ease: "expo.out", morphSVG: "#fus-3" });
  gsap.to(".main-1", { duration: 0.6, ease: "expo.out", morphSVG: "#fus-1" });
}

function pastapenne() {
  $(".main-1").css("opacity", 1);
  $(".main-2").css("opacity", 0);
  $(".main-3").css("opacity", 1);
  gsap.to(".main-3", { duration: 0.6, ease: "expo.out", morphSVG: "#pen-1" });
  gsap.to(".main-1", { duration: 0.6, ease: "expo.out", morphSVG: "#pen-3" });
}

function pastaravioli() {
  $(".main-1").css("opacity", 1);
  $(".main-2").css("opacity", 1);
  $(".main-3").css("opacity", 1);
  gsap.to(".main-1", { duration: 0.6, ease: "expo.out", morphSVG: "#rav-1" });
  gsap.to(".main-2", { duration: 0.6, ease: "expo.out", morphSVG: "#rav-2" });
  gsap.to(".main-3", { duration: 0.6, ease: "expo.out", morphSVG: "#rav-3" });
}

var pastaFns = {
  spaghetti: pastaspaghetti,
  penne: pastapenne,
  fusilli: pastafusilli,
  farfalle: pastafarfalle,
  ravioli: pastaravioli
};

$(".pf-menu__items a").on("click", function () {
  var pastaChosen = $(this).data("destination");
  var currentPasta = $wrapper.attr("data-pasta");
  if (pastaChosen !== currentPasta) {
    if (pastaFns[pastaChosen]) pastaFns[pastaChosen]();
    swapContent(pastaChosen);
  }
  closeMenu();
  $(".pf-menu").toggleClass("active");
});

function swapContent(item) {
  const tl = gsap.timeline({ paused: true });
  tl
    .add("swap-out")
    .to(".pasta__background", {
      opacity: 0,
      ease: "power2.inOut",
      duration: 0.1
    })
    .to(
      "h2 .char",
      {
        y: "-100%",
        opacity: 0,
        ease: "power2.inOut",
        stagger: 0.03
      },
      "-=0.0"
    )
    .to(".pasta__dish", {
      opacity: 0,
      x: "25%",
      y: "-10%",
      rotation: 45,
      transformOrigin: "center center",
      ease: "power2.inOut",
      duration: 0.5
    }, "-=1.5")
    .to(
      ".pasta__info__recipes a span",
      {
        y: "100%",
        opacity: 0,
        ease: "power4.out",
        duration: 0.5
      },
      "swap-out"
    )
    .add("swap-out-complete")
    .add(function () {
      $wrapper.attr("data-pasta", item);
      tl.resume();
    })
    .add("swap-in")
    .to("h2 .char", {
      y: 0,
      opacity: 1,
      ease: "power2.inOut",
      duration: 1,
      stagger: 0.01
    }, "swap-in")
    .to(
      ".pasta__background",
      {
        opacity: 0.3,
        ease: "power2.inOut",
        duration: 0.5
      },
      "swap-in"
    )
    .to(
      ".pasta__info__recipes a span",
      {
        y: 0,
        opacity: 1,
        ease: "power4.out",
        duration: 1
      },
      "swap-in+=0.4"
    )
    .to(
      ".pasta__dish",
      {
        opacity: 1,
        x: 0,
        y: 0,
        rotation: 0,
        transformOrigin: "center center",
        ease: "power2.inOut",
        duration: 0.8
      },
      "swap-in+=0.45"
    );
  tl.restart();
  tl.tweenTo("swap-out-complete");
}

$(".pf-menu__link").on("click", function () {
  $(".pf-menu").toggleClass("active");
  if ($(".pf-menu").hasClass("active")) {
    openDatMenu();
  } else {
    closeMenu();
  }
});

function openDatMenu() {
  gsap.to(".pf-menu__items", {
    scale: 1,
    opacity: 1,
    zIndex: 10,
    visibility: "visible",
    ease: "power2.inOut",
    duration: 0.2
  });
  gsap.to(".pf-menu__items a", {
    backgroundPosition: "-100% 0",
    ease: "power2.inOut",
    duration: 0.5,
    stagger: 0.2,
    delay: 0.2
  });
  gsap.to(".pf-menu__items a span", {
    opacity: 1,
    x: "20%",
    ease: "power2.inOut",
    duration: 0.3,
    stagger: 0.2,
    delay: 0.4
  });
  gsap.to(".pf-menu__items a img", {
    opacity: 0.4,
    x: "-20%",
    ease: "power2.inOut",
    duration: 0.3,
    stagger: 0.2,
    delay: 0.5
  });
}

function closeMenu() {
  gsap.to(".pf-menu__items", {
    scale: 0,
    opacity: 0,
    zIndex: -1,
    visibility: "hidden",
    ease: "power2.inOut",
    duration: 0.4,
    delay: 0.5
  });
  gsap.to(".pf-menu__items a", {
    backgroundPosition: "0",
    ease: "power2.inOut",
    duration: 0.5
  });
  gsap.to(".pf-menu__items a span", {
    opacity: 0,
    x: "-20%",
    ease: "power2.inOut",
    duration: 0.3
  });
  gsap.to(".pf-menu__items a img", {
    opacity: 0,
    x: "20%",
    ease: "power2.inOut",
    duration: 0.2
  });
}
