// Develop the film strip once, in sequence. The final keyframe equals its unanimated state.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-exposed");
      observer.unobserve(entry.target);
      // Remove the filled animation so a hover can respond afterward. The resting transform is identical.
      setTimeout(() => entry.target.classList.remove("is-exposed"), 1150);
    }
  }), {threshold: .28});
  document.querySelectorAll(".motion-strip").forEach(strip => observer.observe(strip));
}
