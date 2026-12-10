document.addEventListener("DOMContentLoaded", () => {
  const roles = ["Full-Stack Developer", "Programmer", "Unity Developer", "Game Programmer"];
  const typingText = document.querySelector(".typing-text");
  let roleIndex = 0;
  let characterIndex = 0;
  let isDeleting = false;

  function typeRole() {
    if (!typingText) return;
    const role = roles[roleIndex];
    characterIndex += isDeleting ? -1 : 1;
    typingText.textContent = role.slice(0, characterIndex);

    let delay = isDeleting ? 35 : 75;
    if (!isDeleting && characterIndex === role.length) {
      isDeleting = true;
      delay = 1800;
    } else if (isDeleting && characterIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 350;
    }
    window.setTimeout(typeRole, delay);
  }
  typeRole();

  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      const filter = button.dataset.filter;
      projectCards.forEach((card) => {
        const visible = filter === "all" || card.dataset.category === filter;
        card.style.display = visible ? "flex" : "none";
      });
    });
  });

  const faders = document.querySelectorAll(".fade-in");
  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("show");
      activeObserver.unobserve(entry.target);
    });
  }, { threshold: 0.08 });
  faders.forEach((element) => observer.observe(element));

  const sections = document.querySelectorAll("section");
  const links = document.querySelectorAll("#navbar a");
  const progressBar = document.getElementById("progressBar");
  window.addEventListener("scroll", () => {
    const height = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = height > 0 ? `${(window.scrollY / height) * 100}%` : "0%";
    let current = "";
    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 130) current = section.id;
    });
    links.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${current}`));
  });
});
