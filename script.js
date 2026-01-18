const envelope = document.getElementById("envelope");
const flap = envelope.querySelector(".flap");
const letter = document.getElementById("letter");
const openBtn = document.getElementById("openBtn");

envelope.addEventListener("click", () => {
  flap.style.transform = "rotateX(180deg)";
  letter.style.opacity = "1";
  letter.style.top = "0";
});

// Redirect to your existing Valentine page
openBtn.addEventListener("click", () => {
  window.location.href = "valentines.html"; // <-- replace with your page
});
