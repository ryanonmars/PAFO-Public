(() => {
  const viewer = document.querySelector('dialog');
  if (!viewer.showModal) return; // Links still open their original files.

  const video = viewer.querySelector('video');
  const title = viewer.querySelector('h2');
  const still = viewer.querySelector('.still');
  const pager = viewer.querySelector('.pager');
  const slides = [...document.querySelectorAll('.shots a')];
  let current = 0;

  function show(index) {
    current = (index + slides.length) % slides.length;
    const slide = slides[current];
    title.textContent = slide.querySelector('h3').textContent;
    still.alt = slide.querySelector('img').alt;
    still.src = slide.href;
    pager.querySelector('span').textContent = (current + 1) + ' / ' + slides.length;
  }

  function openMedia(link, action) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
      event.preventDefault();
      const isMovie = link.classList.contains('watch');
      still.hidden = pager.hidden = isMovie;
      video.hidden = !isMovie;
      action();
      viewer.showModal();
      if (isMovie) video.play().catch(() => { /* Native controls remain available. */ });
    });
  }

  const film = document.querySelector('.watch');
  openMedia(film, () => {
    title.textContent = 'Around the Bend';
    video.src = film.href;
  });
  slides.forEach((link, index) => openMedia(link, () => show(index)));
  pager.querySelectorAll('button').forEach((button, index) => {
    button.addEventListener('click', () => show(current + (index ? 1 : -1)));
  });
  viewer.addEventListener('keydown', event => {
    if (still.hidden) return;
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  viewer.querySelector('.close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => {
    if (video.hasAttribute('src')) {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
  });
})();
