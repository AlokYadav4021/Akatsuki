let tl = gsap.timeline()
gsap.registerPlugin(ScrollTrigger);

tl.from("nav .left", {
  y: -30,
  opacity:0,
  duration:0.8,
  stager:0.5
  // scale:0  
});
tl.from("nav .right", {
  y: -30,
  opacity: 0,
  duration: 0.8,
  stager: 0.5,
  // scale:0
});

gsap.from(".question_set1_top .left", {
  opacity: 0,
  y: 30,
  duration: 1,
  stagger: 0.2,
  scrollTrigger: {
    trigger: ".question_set1_top .right",
    scroller: "body",
    start: "top 80%",
    end: "top 70% ",
    scrub: 2,
  },
});

gsap.from(".question_set1_top .right", {
  opacity: 0,
  scale: 0,
  duration: 1,
  yoyo: true,
  scrollTrigger: {
    trigger: ".question_set1_top .right",
    scroller:"body",
    start:"top 80%",
    end:"top 70% ",
    scrub:2,
  }, 
}); 


gsap.from(".question_set1_bottom .left:first-child img ", {
  rotate: 190,
  duration: 1,
  scrollTrigger: {
    trigger: ".question_set1_bottom ",
    scroller: "body",
    marker:true,
    start: "top 80%",
    end: "top 70% ",
    scrub: 2,
  },
});


gsap.from(".question_set1_bottom .right", {
  opacity: 0,
  y: 30,
  duration: 1,
  stagger: 0.2,
  scrollTrigger: {
    trigger: ".question_set1_bottom  .right",
    scroller: "body",
    start: "top 80%",
    end: "top 70% ",
    scrub: 2,
  },
});


gsap.from(".question_set_2 .cont .text ", {
  scale: 0,
  duration: 1,
  scrollTrigger: {
    trigger:".question_set_2 ",
    scroller:"body",
    // markers: true,
    start:"top 50%"
  },
});


gsap.from(".question_set_3 .left .contant", {
  y: 20,
  opacity: 0,
  stagger: 0.3,
  scrollTrigger: {
    trigger: ".question_set_3 ",
    scroller: "body",
    // markers: true,
    start: "top 50%",
    end:"top 30%"
  },
});
gsap.from(".question_set_4 .four_q", {
  y: 100,
  opacity: 0,
  duration: 1,
  stagger: 0.5,
  scrollTrigger: {
    trigger: ".question_set_4",
    scroller: "body",
    start: "top 60%",
    end: "bottom 20%",
    // markers: true,
    toggleActions: "play none none reverse",
  },
});


gsap.from(".question_set_4 .main_img", {
  opacity: 0,
  scale: 0,
  duration: 1,
  yoyo: true,
  scrollTrigger: {
    trigger: ".question_set_4",
    scroller:"body",
    start:"top 80%",
    end:"top 50% ",
    scrub:2,
  }, 
});
gsap.from(".question_set_5 .cont .ques", {
  y: 100,
  opacity: 0,
  duration: 1,
  stagger: 1,
  scrollTrigger: {
    trigger: ".question_set_5",
    scroller: "body",
    start: "top 60%",
    end: "bottom 20%",
    // markers: true,
    toggleActions: "play none none reverse",
  },
});


gsap.from(".question_set_5 img ", {
  opacity: 0,
  scale: 0,
  duration: 1,
  yoyo: true,
  scrollTrigger: {
    trigger: ".question_set_5",
    scroller: "body",
    start: "top 80%",
    end: "top 50% ",
    scrub: 2,
  },
});



gsap.from(".last_question_set .fincont", {
  scale: 0,
  duration: 1,
  scrollTrigger: {
    trigger: ".last_question_set ",
    scroller: "body",
    // markers: true,
    start: "top 50%",
  },
});