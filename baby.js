document.addEventListener("DOMContentLoaded", (event) => {
  gsap.registerPlugin(ScrollTrigger)
  
 // This is a Tween
gsap.to("box", { rotation: 36, x: 100, duration: 4 });

// And this is a Timeline, containing three sequenced tweens
let tl = gsap.timeline();
tl.to(".box1", {duration: 1, x: 190})
  .to(".box2", {duration: 2, x: 190})
  .to(".box3", {duration: 1, x: -190})
  .to(".box1", {duration: 1, x: 500})
  
 });