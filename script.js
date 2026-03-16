// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Wait for DOM
document.addEventListener('DOMContentLoaded', function() {
  const hero = document.getElementById('hero');
  const headlineSpans = document.querySelectorAll('.headline span');
  const statCards = document.querySelectorAll('.stat-card');
  const visualContainer = document.querySelector('.visual-container');
  const bgLayers = document.querySelectorAll('.bg-layer');
  const carGlow = document.querySelector('.car-glow');
  const carBody = document.querySelector('.car-body');

  // 🎬 Cinematic Intro Timeline
  const introTL = gsap.timeline({
    defaults: { duration: 1.2, ease: 'back.out(1.7)' }
  });

  // Stagger headline letters
  introTL.from(headlineSpans, {
    y: 120,
    opacity: 0,
    scale: 0.7,
    rotationX: 90,
    stagger: 0.06
  }, 0);

  // Stats cards entrance
  introTL.from(statCards, {
    y: 80,
    opacity: 0,
    scale: 0.8,
    rotationY: 30,
    stagger: 0.15,
    duration: 0.9,
    ease: 'elastic.out(1, 0.5)'
  }, '-=0.6');

  // Visual container reveal
  introTL.from(visualContainer, {
    scale: 0.6,
    y: 100,
    opacity: 0,
    rotation: -10,
    duration: 1.4,
    ease: 'power3.out'
  }, '-=1');

  // Background layers subtle entrance
  introTL.from(bgLayers, {
    scale: 0.5,
    opacity: 0,
    duration: 2,
    stagger: 0.3,
    ease: 'power2.out'
  }, '-=1.5');

  // 🚀 Premium Scroll Animations
  const scrollTL = gsap.timeline({
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: 'bottom top',
      scrub: 0.75, // Perfect scrub value for cinematic feel
      anticipatePin: 1,
      invalidateOnRefresh: true
    }
  });

  // Multi-layered scroll choreography
  scrollTL
    // Main visual - complex cinematic motion
    .to(visualContainer, {
      xPercent: -110,
      yPercent: -55,
      rotation: 16,
      rotationX: 12,
      scale: 1.4,
      ease: 'power2.out'
    }, 0)

    // Car glow intensifies
    .to(carGlow, {
      scale: 1.6,
      filter: 'blur(50px)',
      opacity: 1.4,
      ease: 'power2.out'
    }, 0)

    // Car body tilts forward
    .to(carBody, {
      rotationX: 22,
      yPercent: -25,
      scaleY: 1.15,
      ease: 'power2.out'
    }, 0)

    // Headline parallax + fade
    .to('.headline', {
      yPercent: -35,
      scale: 0.88,
      opacity: 0.7,
      rotationX: 8,
      ease: 'power2.out'
    }, 0)

    // Stats subtle movement
    .to(statCards, {
      yPercent: 45,
      opacity: 0.6,
      scale: 0.92,
      stagger: 0.02,
      ease: 'power2.out'
    }, 0)

    // Background layers parallax (different speeds for depth)
    .to('.bg-layer-1', {
      scale: 1.8,
      xPercent: 30,
      yPercent: -20,
      ease: 'power1.out'
    }, 0)
    .to('.bg-layer-2', {
      scale: 1.4,
      xPercent: -25,
      yPercent: 15,
      rotation: -5,
      ease: 'power1.out'
    }, 0)
    .to('.bg-layer-3', {
      scale: 2.2,
      opacity: 0.1,
      ease: 'power1.out'
    }, 0);

  // 🎛️ Additional ScrollTrigger for scroll prompt
  ScrollTrigger.create({
    trigger: '.scroll-prompt',
    start: 'bottom bottom-=20%',
    end: 'bottom top',
    scrub: true,
    onUpdate: (self) => {
      gsap.to('.scroll-prompt', {
        opacity: 1 - self.progress * 2,
        scale: 1 - self.progress * 0.3,
        y: self.progress * 50
      });
    }
  });

  // 🔄 Performance optimization & refresh
  let ctx = gsap.context(() => {});
  
  window.addEventListener('resize', () => {
    ctx.kill();
    ScrollTrigger.refresh();
    ctx = gsap.context(() => {});
  });

  // Preload fonts for smoother animation
  document.fonts.ready.then(() => {
    introTL.restart();
  });
});