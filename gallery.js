(() => {
  const maps = [
    {
      file: 'finch-west-land-use.png', date: '2026-11-09',
      preview: { focus: '34% 42%', zoom: 1.75 },
      title: 'Toronto TTC Land Use • Line 6 Finch West',
      alt: 'The Finch West line between Humber College and Finch West station, with surrounding buildings coloured by land use.'
    },
    {
      file: 'health-in-motion.jpg', date: '2024-11-06',
      preview: { focus: '39% 42%', zoom: 2 },
      title: 'Health in Motion',
      alt: 'A 3D map of Ontario’s Golden Horseshoe uses height for diabetes prevalence and colour for weekly recreational physical activity.'
    },
    {
      file: 'hokkaido-attractions.jpg', date: '2023-03-06',
      preview: { focus: '56% 50%', zoom: 1.56 },
      title: 'Tourist Attraction Accessibility by Rail in Hokkaido, Japan',
      alt: 'Railway stations, attractions and driving-time bands across Hokkaido, Japan.'
    },
    {
      file: 'tohoku-attractions.jpg', date: '2023-03-06',
      preview: { focus: '82% 50%', zoom: 1.6 },
      title: 'Tourist Attraction Accessibility by Rail in Northern Tōhoku, Japan',
      alt: 'Railway routes, tourist attractions and driving-time bands in Akita, Aomori and Iwate, Japan.'
    }
  ];
  const trajectories = [
    {
      file: 'halifax-space-time-path.jpg', date: '2024-06-15',
      preview: { focus: '30% 80%', zoom: 1.34 },
      title: 'Halifax Space-Time Path • 2024',
      alt: 'An oblique map of Halifax showing coloured travel paths over the city and harbour, with an overview inset.'
    },
    {
      file: 'oahu-space-time-path.jpg', date: '2024-04-26',
      preview: { focus: '76% 43%', zoom: 1.16 },
      title: 'Oʻahu Space-Time Path • 2024',
      alt: 'Multicoloured paths trace travel across Oʻahu, including Honolulu, from April 14 to 22.'
    }
  ];

  function createTile(work) {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'gallery-tile';
    tile.setAttribute('aria-haspopup', 'dialog');
    tile.setAttribute('aria-controls', 'figure-viewer');
    tile.setAttribute('aria-label', 'Enlarge ' + work.title);
    tile.dataset.figureTitle = work.title;
    tile.dataset.fullImage = './assets/gallery/' + work.file;

    const image = document.createElement('img');
    image.src = './assets/gallery/previews/' + work.file.replace(/\.[^.]+$/, '.jpg');
    if (work.preview) {
      const { focus, zoom } = work.preview;
      image.style.objectPosition = focus;
      image.style.transformOrigin = focus;
      image.style.transform = `scale(${zoom})`;
    }
    image.alt = work.alt;
    image.loading = 'lazy';

    const title = document.createElement('span');
    title.className = 'gallery-tile-title';
    title.textContent = work.title;
    tile.append(image, title);
    return tile;
  }

  for (const [gridId, works] of [['map-tiles', maps], ['trajectory-tiles', trajectories]]) {
    works.sort((a, b) => b.date.localeCompare(a.date));
    document.getElementById(gridId).append(...works.map(createTile));
  }

  const link = document.querySelector('nav a[href="#gallery"]');
  const skipLink = document.querySelector('.skip-link');
  const backToTop = document.querySelector('.back-to-top');
  const backToMain = document.querySelector('.back-to-main');
  function syncNavigation() {
    const inGallery = location.hash === '#gallery';
    if (inGallery) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
    skipLink.hash = inGallery ? 'gallery' : 'main';
    backToTop.hash = inGallery ? 'gallery' : 'about';
    backToMain.hidden = !inGallery;
    document.title = inGallery ? 'Gallery | Peter Haoxuan Ge' : 'Peter Haoxuan Ge';
  }
  window.addEventListener('hashchange', syncNavigation);
  syncNavigation();
})();
