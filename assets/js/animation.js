// js tsotra
function animateCSS(element, animation, callback) {
  const node = document.querySelector(element);
  node.classList.add("animate__animated", animation);

  function handleAnimationEnd () {
    node.classList.remove("animate__animated", animation);
    node.removeEventListener("animationend", handleAnimationEnd);

    if (typeof callback === "function") callback();
  }

  node.addEventListener("animationend", handleAnimationEnd);
}

window.addEventListener("load", () => {
  animateCSS("#main_p", "animate__fadeIn");
});

// gsap
// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

window.addEventListener("load", () => {
  gsap.fromTo(".main_form" ,
    { 
        opacity: 0,
        y: 100
    },
    { 
        opacity: 1, 
        y: 0,
        duration: 2, 
        ease: "back.out(3.2)" 
    }
  );
});

gsap.fromTo(".carousel_1",
  {
    y: 50,
    opacity: 0.3
  },
  {
    y: -40,
    opacity: 1,
    duration: 1.2,
    ease: "power1.out",
    scrollTrigger: {
      trigger: ".carousel_1",
      start: "top 80%",
      toggleActions: "play none none reverse"
    }
  }
);