// Inject Header
fetch("header.html")
  .then((res) => res.text())
  .then((data) => {
    document.getElementById("header").innerHTML = data;

    // بعد از وارد شدن هدر، دکمه منو و لیست منو پیدا می‌شوند
    const btn = document.getElementById("menu-btn");
    const nav = document.getElementById("nav-links");

    if (btn && nav) {
      btn.addEventListener("click", () => {
        nav.style.display = nav.style.display === "flex" ? "none" : "flex";
      });
    }
  });

// Inject Footer
fetch("footer.html")
  .then((res) => res.text())
  .then((data) => {
    document.getElementById("footer").innerHTML = data;
  });

// Scroll Animation
const scrollItems = document.querySelectorAll(".feature-card, .menu-card");

window.addEventListener("scroll", () => {
  scrollItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      item.classList.add("visible");
    }
  });
});