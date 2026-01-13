function openLogin() {
  document.getElementById("loginModal").style.display = "block";
}

function closeLogin() {
  document.getElementById("loginModal").style.display = "none";
}

function openSignup() {
  document.getElementById("signupModal").style.display = "block";
}

function closeSignup() {
  document.getElementById("signupModal").style.display = "none";
}

// Auto-slider for the hero middle section
document.addEventListener('DOMContentLoaded', () => {
  const slidesContainer = document.querySelector('.slides');
  if (!slidesContainer) return;

  const slides = slidesContainer.querySelectorAll('.slide');
  if (slides.length === 0) return;

  const slideCount = slides.length;

  // Clone first slide to create a seamless looping effect
  const firstClone = slides[0].cloneNode(true);
  slidesContainer.appendChild(firstClone);

  let index = 0;
  let intervalMs = 1800; // change this value to speed up / slow down
  let interval = setInterval(moveNext, intervalMs);

  function moveNext() {
    index++;
    slidesContainer.style.transition = 'transform 0.6s ease-in-out';
    slidesContainer.style.transform = `translateX(-${index * 100}%)`;
  }

  slidesContainer.addEventListener('transitionend', () => {
    // When we've moved to the cloned first slide, jump back to real first slide
    if (index === slideCount) {
      slidesContainer.style.transition = 'none';
      index = 0;
      slidesContainer.style.transform = `translateX(0)`;
    }
  });

  // Pause on hover
  const slider = document.querySelector('.slider');
  if (slider) {
    slider.addEventListener('mouseenter', () => clearInterval(interval));
    slider.addEventListener('mouseleave', () => {
      clearInterval(interval);
      interval = setInterval(moveNext, intervalMs);
    });
  }
});
