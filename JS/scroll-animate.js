



// These are different type of animations used

// Type 1
// To animate (TranslateY) on scroll 
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    } else {
      entry.target.classList.remove('visible'); // Reset when not in view
    }
  });
}, {
  threshold: 0.1
});

document.querySelectorAll('#scroll-animate').forEach(div => {
  observer.observe(div);
});




// Type 2
// To animate (TranslateX/Y) on scroll
const scrollTranslate = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    } else {
      entry.target.classList.remove('visible'); // Reset when not in view
    }
  });
}, {
  threshold: 0.1
});

document.querySelectorAll('.translateScroll').forEach(div => {
  scrollTranslate.observe(div);
});


