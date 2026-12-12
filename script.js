function toggleMenu() {
  document.getElementById("navMenu").classList.toggle("show");
}

// Contact form demo
function sendToWhatsApp(event) {
  event.preventDefault();

  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let message = document.getElementById("message").value;

  let whatsappNumber = "91 8760130152"; // <-- CHANGE THIS

  let fullMessage =
    "Name: " + name + "%0A" +
    "Phone: " + phone + "%0A" +
    "Message: " + message;

  let url = "https://wa.me/" + whatsappNumber + "?text=" + fullMessage;

  window.open(url, "_blank");
}



// Duplicate content automatically for smooth scrolling
const scrollContent = document.querySelector('.scroll-content');
scrollContent.innerHTML += scrollContent.innerHTML;



// Toggle mobile menu
function toggleMenu() {
  const nav = document.getElementById('navMenu');
  nav.classList.toggle('show');
}

// Scroll-triggered animations
const faders = document.querySelectorAll('.fade-in, .stagger > *, .contact-info .info-box');

const appearOptions = {
  threshold: 0.2,
  rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.style.animationPlayState = 'running';
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  fader.style.animationPlayState = 'paused';
  appearOnScroll.observe(fader);
});







