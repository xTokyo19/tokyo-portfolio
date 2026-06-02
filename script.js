const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

menuToggle?.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

document.querySelectorAll(".nav-menu a").forEach(link => {
  link.addEventListener("click", () => navMenu.classList.remove("open"));
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.16 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

function sendMessage(event) {
  event.preventDefault();

  const name = encodeURIComponent(document.getElementById("name").value.trim());
  const email = encodeURIComponent(document.getElementById("email").value.trim());
  const message = encodeURIComponent(document.getElementById("message").value.trim());

  const subject = encodeURIComponent("Portfolio Contact Inquiry");
  const body = `Name: ${name}%0AEmail: ${email}%0A%0AMessage:%0A${message}`;

  window.location.href = `mailto:Babe.bry19@gmail.com?subject=${subject}&body=${body}`;
}
