document.addEventListener("DOMContentLoaded", () => {
  // Bottom nav smooth scrolling
  const navItems = document.querySelectorAll(".nav-item");

  navItems.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const section = document.getElementById(targetId);
      if (section) {
        section.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }

      navItems.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // Falling leaves
  const leafContainer = document.getElementById("leaf-container");
  if (leafContainer) {
    const leafCount = 28;
    for (let i = 0; i < leafCount; i++) {
      const leaf = document.createElement("div");
      leaf.classList.add("leaf");

      const size = 14 + Math.random() * 20;
      leaf.style.width = `${size}px`;
      leaf.style.height = `${size * 1.35}px`;
      leaf.style.left = `${Math.random() * 100}%`;

      const fallDuration = 12 + Math.random() * 12;
      const driftDuration = 4 + Math.random() * 4;
      const delay = Math.random() * -fallDuration;

      leaf.style.animationDuration = `${fallDuration}s, ${driftDuration}s`;
      leaf.style.animationDelay = `${delay}s, ${delay / 2}s`;
      leaf.style.opacity = (0.4 + Math.random() * 0.6).toFixed(2);

      leafContainer.appendChild(leaf);
    }
  }
});
