// Content stays visible if scripting or motion support is unavailable.
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !motionPreference.matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (!motionPreference.matches) entry.target.classList.add('motion-enter');
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12});
  document.querySelectorAll('.project-card, .approach-copy, .football-story, .field-lessons article').forEach(element => observer.observe(element));
}
