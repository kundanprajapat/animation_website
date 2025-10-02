gsap.to(".nav",{
    backgroundColor : "#000",
    height:"80px",
    duration:0.5,
    scrollTrigger:{
        trigger:".nav",
        scroller:"body",
        start:"top -10%",
        end:"top -11%",
        scrub:1
    }

})

gsap.to(".main",{
    backgroundColor : "#000",
    scrollTrigger:{
        trigger:".main",
        scroll:"body",
        start:"top -30%",
        end:"top -80%",
        scrub:2
    }
})

gsap.from(".about img, .about-us",{
   y:50,
   opacity:0,
   duration:1,
   scrollTrigger:{
      trigger:".about",
      scroller:"body",
    //   markers:true,
      start:"top 60%",
      end:"top 55%",
      scrub:1,
   }
})

gsap.from(".box img, .boxes",{
    y:50,
    opacity:0,
    duration:1,
    stagger:0.5,
    scrollTrigger:{
       trigger:".box",
       scroller:"body",
    //    markers:true,
       start:"top 60%",
       end:"top 55%",
       scrub:1,
    }
 })

 gsap.from(".page4 h1",{
    y:50,
    scrollTrigger:{
       trigger:".page4 h1",
       scroller:"body",
    //    markers:true,
       start:"top 80%",
       end:"top 75%",
       scrub:1,
    }
 })