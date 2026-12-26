(() => {
  const viewer = document.querySelector('dialog');
  if (!viewer.showModal) return; // Links still open their original files.

  const cinema = viewer.querySelector('.cinema');
  const video = cinema.querySelector('video');
  const world = viewer.querySelector('.world');
  const replays = [...cinema.querySelectorAll('nav a')];
  const autoplay = cinema.querySelector('input');
  let playing = 0;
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

  function play(index) {
    playing = index;
    const replay = replays[index];
    const name = replay.querySelector('span').textContent;
    title.textContent = name;
    world.textContent = replay.dataset.world;
    video.setAttribute('aria-label', name + '. ' + replay.dataset.description);
    replays.forEach(link => link.removeAttribute('aria-current'));
    replay.setAttribute('aria-current', 'true');
    replay.scrollIntoView({ block: 'nearest' });
    video.src = replay.href;
    video.play().catch(() => { /* Native controls remain available. */ });
  }

  function onActivate(link, action) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
      event.preventDefault();
      action();
    });
  }

  function openViewer(isMovie) {
    still.hidden = pager.hidden = isMovie;
    cinema.hidden = world.hidden = !isMovie;
    viewer.showModal();
  }

  onActivate(document.querySelector('.watch'), () => {
    openViewer(true);
    play(0);
  });
  replays.forEach((link, index) => onActivate(link, () => play(index)));
  video.addEventListener('ended', () => {
    if (viewer.open && autoplay.checked && playing + 1 < replays.length) play(playing + 1);
  });
  slides.forEach((link, index) => onActivate(link, () => {
    show(index);
    openViewer(false);
  }));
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
