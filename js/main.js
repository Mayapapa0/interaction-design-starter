// Empty on purpose. Nothing goes in here until Week 5.
// This line proves the file is connected: look for it in the browser console.
console.log('main.js is connected');

gsap.registerPlugin(ScrollTrigger);

// 1 ONE TIMELINE FOR THE WHOLE CHAPTER, HANDED TO THE SCROLL
const tl2 = gsap.timeline({
  scrollTrigger: {
    trigger: "#chapter-2-image-section",
    pin: true, // the chapter stays on the screen...
    start: "top top", // ...from when its top reaches the top of the screen...
    end: "+=600%", // ...for six screens' worth of scrolling
    scrub: 1, // the scroll moves the playhead; 1 lets it catch up over a second
    markers: true, // DELETE BEFORE YOU PUBLISH
  },
});

// 2 THE STEPS, ONE BEAT AT A TIME
// With scrub, a step's duration is no longer seconds: it is its share of
// the scrolling. Most steps here have the standard 0.5, and the whole
// timeline is shared out over the six screens set by end, above.
//
// autoAlpha is opacity that also hides the beat properly when it reaches
// 0, so an invisible beat can never get in the way of a click.
//
// "+=1" is a pause (demo 2): the beat stays on screen for a while before
// it goes.
//
// Each line starting tl. adds a step on the end of the timeline, the same
// as the lines starting with a dot in demos 1 and 2.

// Beat 01: in, wait, out
tl2.from("#beat-01-image", { autoAlpha: 0, y: 40 })
.to("#beat-02-text", { left: 0})
.to("#beat-03-text", { left: 0 })
.to("#beat-01-image", { autoAlpha: 0 })
.to("#beat-02-text", {  autoAlpha: 0 },"<")
.to("#beat-03-text", {  autoAlpha: 0 },"<")
.from("#beat-04-image", { autoAlpha: 0, y: 40 })
.from("#beat-05-text", { autoAlpha: 0, y: 40 })
.from("#beat-06-text", { autoAlpha: 0, y: 40 })







const tl3 = gsap.timeline({
  scrollTrigger: {
    trigger: "#chapter-3-2010-instagram-looks",
    pin: true, // the chapter stays on the screen...
    start: "top top", // ...from when its top reaches the top of the screen...
    end: "+=600%", // ...for six screens' worth of scrolling
    scrub: 1, // the scroll moves the playhead; 1 lets it catch up over a second
    markers: true, // DELETE BEFORE YOU PUBLISH
  },
});
