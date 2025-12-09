// Mobile nav toggle
const navToggle = document.getElementById("nav-toggle");
const nav = document.querySelector(".nav");

navToggle.addEventListener("click", () => {
  nav.classList.toggle("nav--open");
});

// Close nav when clicking a link (mobile)
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("nav--open");
  });
});

// Set current year in footer
const yearSpan = document.getElementById("year");
yearSpan.textContent = new Date().getFullYear();

// Simple scroll animation with IntersectionObserver
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        if (entry.target.classList.contains("hero")) {
          entry.target.classList.add("hero--visible");
        } else {
          entry.target.classList.add("section--visible");
        }
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  }
);

document.querySelectorAll(".section, .hero").forEach((section) => {
  observer.observe(section);
});

// (Optional) prevent default form submit for now
//const contactForm = document.querySelector(".contact__form");
//if (contactForm) {
 // contactForm.addEventListener("submit", (e) => {
   // e.preventDefault();
   // alert("Thank you! We will contact you soon.");
    //contactForm.reset();
 // });
//}

// Contact form submit
const contactForm = document.querySelector(".contact__form");

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = contactForm.querySelector("input[placeholder='Your Name']").value;
    const mobile = contactForm.querySelector("input[placeholder='Mobile Number']").value;
    const message = contactForm.querySelector("textarea").value;

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, mobile, message }),
      });

      const data = await res.json();

      if (data.success) {
        alert("Thank you! We will contact you soon.");
        contactForm.reset();
      } else {
        alert("Error sending message.");
      }
    } catch (err) {
      alert("Cannot connect to server.");
    }
  });
}

