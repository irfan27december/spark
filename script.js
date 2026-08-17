document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  menuToggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  document.querySelectorAll(".main-nav a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  const form = document.getElementById("quoteForm");
  const status = document.getElementById("formStatus");

  form?.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const name = data.get("name")?.trim();
    const phone = data.get("phone")?.trim();
    const email = data.get("email")?.trim();
    const service = data.get("service")?.trim();
    const message = data.get("message")?.trim();

    const subject = encodeURIComponent(`Spark Cleaning Quote Request - ${service}`);
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message || "No additional message provided."}`
    );

    status.textContent = "Opening your email app…";
    window.location.href = `mailto:pram84950@gmail.com?subject=${subject}&body=${body}`;

    setTimeout(() => {
      status.textContent = "If your email app did not open, please call 0403 296 285.";
    }, 1800);
  });
});
