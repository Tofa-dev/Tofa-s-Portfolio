const skills = [
    { name: "JavaScript", level: 85, label: "Proficient" },
    { name: "Python", level: 80, label: "Proficient" },
    { name: "HTML & CSS", level: 98, label: "Strong" },
    { name: "Video", level: 50, label: "Growing" },
    { name: "react", level: 30, label: "Growing" },
  ];

  const grid = document.getElementById('skills-grid');
  skills.forEach(s => {
    const el = document.createElement('div');
    el.className = 'skill-item';
    el.innerHTML = `
      <p class="skill-name">${s.name}</p>
      <div class="skill-bar-bg">
        <div class="skill-bar-fill" style="width: 0%" data-width="${s.level}%"></div>
      </div>
      <p class="skill-level">${s.label}</p>
    `;
    grid.appendChild(el);
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
          bar.style.width = bar.dataset.width;
        });
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });

  observer.observe(grid);

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });