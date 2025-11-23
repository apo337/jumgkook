// 🔹 ทำให้ Navbar เปลี่ยนสีตอนเลื่อน
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// 🔹 ทำให้ section หรือ card ค่อยๆ โผล่ขึ้นมา
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".fade-in, .place-card").forEach((el) => observer.observe(el));

// 🔹 ปุ่มกลับขึ้นบน
const toTopBtn = document.createElement("button");
toTopBtn.id = "toTopBtn";
toTopBtn.innerHTML = "↑";
document.body.appendChild(toTopBtn);

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    toTopBtn.classList.add("show");
  } else {
    toTopBtn.classList.remove("show");
  }
});

toTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 🔹 ตรวจสอบและเล่นวิดีโอพื้นหลังอัตโนมัติ
window.addEventListener("DOMContentLoaded", () => {
  const video = document.querySelector(".bg-video");
  if (video) {
    video.play().catch((err) => {
      console.warn("Video autoplay blocked. Showing poster instead.", err);
      video.setAttribute("poster", "https://cdn.pixabay.com/photo/2017/01/20/00/30/coffee-1995090_1280.jpg");
    });
  }
});

// 🔹 เมื่อลิงก์ใน navbar ถูกคลิก → เน้น active
document.querySelectorAll(".navbar a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".navbar a").forEach((a) => a.classList.remove("active"));
    link.classList.add("active");
  });
});

// 🔹 ปุ่มส่งฟอร์มจำลอง (ไม่ต้องใช้ Backend)
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("✅ ขอบคุณที่ติดต่อเรา! เราจะตอบกลับโดยเร็วที่สุดค่ะ");
    contactForm.reset();
  });
}

