// Contact form submission
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault(); // prevent page reload
  document.getElementById("formMessage").innerText =
    "✅ Thank you! Your message has been sent.";
  this.reset();
});
