(() => {
  const viewer = document.querySelector('#figure-viewer');
  if (!viewer || typeof viewer.showModal !== 'function') return;

  const content = viewer.querySelector('.figure-viewer-content');
  const closeButton = viewer.querySelector('.figure-viewer-close');
  let trigger = null;
  let scrollPosition = 0;
  let backdropPointerDown = false;

  function createFigure(button, index) {
    const thumbnail = button.querySelector('img');
    const image = document.createElement('img');
    image.className = 'figure-viewer-image';
    image.alt = thumbnail.alt;
    image.src = button.dataset.fullImage || thumbnail.src;
    const caption = document.createElement('figcaption');
    caption.id = index === 0 ? 'figure-viewer-caption' : 'figure-viewer-caption-' + (index + 1);
    caption.textContent = button.dataset.figureCaption ?? button.dataset.figureTitle;
    const figure = document.createElement('figure');
    figure.className = 'figure-viewer-figure';
    figure.append(image, caption);
    return figure;
  }

  document.querySelectorAll('.publication-figure, .gallery-tile').forEach(button => {
    button.addEventListener('click', () => {
      const pair = button.closest('.publication-figures-pair');
      const buttons = pair ? Array.from(pair.querySelectorAll('.publication-figure')) : [button];
      trigger = button;
      scrollPosition = window.scrollY;
      content.replaceChildren(...buttons.map(createFigure));
      viewer.setAttribute('aria-label', pair?.dataset.viewerTitle ?? button.dataset.figureTitle);
      viewer.setAttribute('aria-describedby', Array.from(content.querySelectorAll('figcaption'), caption => caption.id).join(' '));
      viewer.classList.toggle('paired-viewer', Boolean(pair));
      viewer.classList.toggle('gallery-viewer', button.classList.contains('gallery-tile'));
      viewer.showModal();
      document.documentElement.classList.add('figure-viewer-open');
      closeButton.focus({ preventScroll: true });
    });
  });

  closeButton.addEventListener('click', () => viewer.close());
  content.addEventListener('click', event => {
    if (event.target.matches('img')) viewer.close();
  });
  function isOutsideImage(target) {
    if (!viewer.classList.contains('gallery-viewer')) return target === viewer;
    return !target.matches('img') && !closeButton.contains(target);
  }
  // A drag starting on the artwork should keep the viewer open.
  viewer.addEventListener('pointerdown', event => {
    backdropPointerDown = isOutsideImage(event.target);
  });
  viewer.addEventListener('click', event => {
    if (isOutsideImage(event.target) && backdropPointerDown) viewer.close();
    backdropPointerDown = false;
  });
  // Native dialog handles Escape and keeps keyboard focus inside the viewer.
  viewer.addEventListener('close', () => {
    if (viewer.open) return;
    document.documentElement.classList.remove('figure-viewer-open');
    window.scrollTo({ top: scrollPosition, behavior: 'instant' });
    trigger?.focus({ preventScroll: true });
    content.replaceChildren();
    viewer.removeAttribute('aria-describedby');
  });
})();
