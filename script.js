// Simple dark mode toggle
document.addEventListener("DOMContentLoaded", () => {
  const footer = document.querySelector("footer");
  const toggleBtn = document.createElement("button");
  toggleBtn.textContent = "Toggle Dark Mode";
  toggleBtn.style.marginTop = "10px";
  toggleBtn.style.padding = "6px 12px";
  toggleBtn.style.border = "none";
  toggleBtn.style.borderRadius = "6px";
  toggleBtn.style.cursor = "pointer";

  footer.appendChild(toggleBtn);

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });
});

// Dark mode styles
const darkStyle = document.createElement("style");
darkStyle.textContent = `
  body.dark {
    background: #121212;
    color: #eee;
  }
  body.dark header {
    background: #111;
  }
  body.dark footer {
    background: #111;
  }
  body.dark .project-card {
    background: #1e1e1e;
    color: #ddd;
  }
`;
document.head.appendChild(darkStyle);
