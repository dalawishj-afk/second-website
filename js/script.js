document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navMenu");
  const backTop = document.getElementById("backTop");

  // Mobile menu
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("show");
    const icon = menuToggle.querySelector("i");
    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-times");
  });

  // Close menu on link click
  document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => nav.classList.remove("show"));
  });

  // Active nav + Back to top
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll("nav a");
  window.addEventListener("scroll", () => {
    let current = "home";
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 180) current = s.id;
    });
    navLinks.forEach(l => {
      l.classList.toggle("active", l.getAttribute("href") === "#" + current);
    });
    backTop.classList.toggle("visible", window.scrollY > 500);
  });

  // Counter animation
  let counted = false;
  function animateCounters() {
    const stats = document.querySelector(".stats");
    if (!stats || counted) return;
    if (stats.getBoundingClientRect().top < window.innerHeight - 80) {
      counted = true;
      document.querySelectorAll(".stat h2").forEach(stat => {
        const target = parseInt(stat.textContent);
        const suffix = stat.textContent.replace(/[0-9]/g, "");
        let count = 0;
        const timer = setInterval(() => {
          count += target / 100;
          if (count >= target) { stat.textContent = target + suffix; clearInterval(timer); }
          else stat.textContent = Math.floor(count) + suffix;
        }, 18);
      });
    }
  }
  window.addEventListener("scroll", animateCounters);

  // Contact form
  // CONTACT FORM - SEND TO WHATSAPP
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = contactForm.querySelector('input[type="text"]').value.trim();
    const email = contactForm.querySelector('input[type="email"]').value.trim();
    const subject = contactForm.querySelector('input[placeholder="Enter subject"]').value.trim();
    const message = contactForm.querySelector("textarea").value.trim();

    if (!name || !email || !message) {
      alert("Please fill in Name, Email and Message.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // Build WhatsApp message
    const text =
`Hello Mariam Junior School - Zirobwe,
I have a message from the website.

*Name:* ${name}
*Email:* ${email}
*Subject:* ${subject || "General Enquiry"}

*Message:*
${message}`;

    const schoolNumber = "256754873002";
    const url = `https://wa.me/${schoolNumber}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank");

    setTimeout(() => {
      alert(`Thank you ${name}! WhatsApp is open. Please press SEND to deliver your message.`);
    }, 500);

    contactForm.reset();
  });
}
  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();
});
// HERO - SLIDING IMAGES BACKGROUND
document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".hero-slide");
  const dotsBox = document.getElementById("heroDots");
  if (!slides.length || !dotsBox) return;

  let current = 0;
  let timer;

  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "hero-dot" + (i === 0 ? " active" : "");
    dot.setAttribute("aria-label", "Slide " + (i + 1));
    dot.addEventListener("click", () => { showSlide(i); restart(); });
    dotsBox.appendChild(dot);
  });
  const dots = dotsBox.querySelectorAll(".hero-dot");

  function showSlide(n) {
    slides[current].classList.remove("active");
    dots[current].classList.remove("active");
    current = (n + slides.length) % slides.length;
    const el = slides[current];
    el.classList.remove("active");
    void el.offsetWidth; // restart zoom
    el.classList.add("active");
    dots[current].classList.add("active");
  }
  function restart() {
    clearInterval(timer);
    timer = setInterval(() => showSlide(current + 1), 5000);
  }

  document.getElementById("heroPrev").addEventListener("click", () => { showSlide(current - 1); restart(); });
  document.getElementById("heroNext").addEventListener("click", () => { showSlide(current + 1); restart(); });

  const hero = document.querySelector(".hero");
  hero.addEventListener("mouseenter", () => clearInterval(timer));
  hero.addEventListener("mouseleave", restart);
  restart();
});
