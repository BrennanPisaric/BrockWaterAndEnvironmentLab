const photos = [
  ["6548816_orig.jpg", "Aerial view of a winding river entering a broad blue lake"],
  ["140530_orig.jpg", "Snow-covered hills and a distant mountain ridge"],
  ["1595994_orig.jpg", "Four people with sampling equipment on a frozen lake"],
  ["17-yk-04a_orig.jpg", "Aerial view of a blue lake surrounded by wetlands"],
  ["20180810-115822_orig.jpg", "Field researcher in a hard hat standing in tall grass"],
  ["20181015-124006_orig.jpg", "Person in a green jacket sitting above a snowy mountain valley"],
  ["20200927-102234_orig.jpg", "Field researcher working on a brush-covered slope"],
  ["2446783_orig.jpg", "Two people with a measuring pole on a frozen lake"],
  ["2679620_orig.jpg", "Red and blue helicopter beside a tundra lake"],
  ["3972243_orig.jpg", "Aerial view of shallow pools in a grassy wetland"],
  ["5185820_orig.jpg", "Snowmobiles and equipment sleds on a frozen lake"],
  ["6519539_orig.jpg", "Pale patches of ground in a grassy landscape seen from above"],
  ["7120536_orig.jpg", "Green wetland and a small pond viewed from above"],
  ["IMG_7992.jpeg", "Forest lake and gravel shore under a partly cloudy sky"],
  ["IMG_8007.jpeg", "Conifers reflected in the still water of a lake"],
  ["IMG_8065.jpeg", "Open plain below a mountain valley under dark clouds"],
  ["IMG_8074.jpeg", "Dry grass and scattered trees below a cloudy mountain sky"],
  ["dscn4931_orig.jpg", "Reeds and a boardwalk beside a lake with mountains in the distance"],
  ["dscn5003_orig.jpg", "Helicopter parked on the tundra near a blue lake"],
  ["fdpaasfx0aesbku_orig.jpeg", "Aerial view of low islands and winding channels in a wetland"],
  ["fsszv7luaaagkk3_orig.jpeg", "Person in an orange jacket beside a dark rock face"],
  ["fvujfcsuuaac6ea_orig.jpeg", "People beside the Old Crow elevation sign"],
  ["fvujfsguuaabptu_orig.jpeg", "People smiling at the open doorway of a blue aircraft"],
  ["fvunmdsuyaaozhs_orig.jpeg", "Stumps and fallen branches on disturbed forest ground"],
  ["fvuyyrzueaevslh_orig.jpeg", "Two people crossing an open, treeless field"],
  ["fvvyoroveaazjre_orig.jpeg", "People and a tripod on a dry slope below the treeline"],
  ["img-1990_orig.jpg", "Snowy terrain with a dark rocky mound viewed from above"],
  ["img-20210902-112151_orig.jpg", "Person sitting among dense trees and shrubs"],
  ["img-2266_orig.jpg", "Small lake below a pale ridge covered with sparse trees"],
  ["img-2550_orig.jpg", "Helicopter and two people on a lakeshore under a cloudy sky"],
  ["img-3909_orig.jpg", "Aerial view of branching lakes and wetlands beneath a cloudy sky"],
  ["img-boyede-2-2_orig.jpg", "Smiling field researcher in a hard hat holding a tool among tall plants"],
  ["p1040093_orig.jpg", "Researcher kneeling by sampling equipment on a frozen lake"],
  ["p1040232_orig.jpg", "Snow-covered clearing in front of thin tree trunks"],
  ["pxl-20210901-182516563-exported-0-1630533196840_orig.jpg", "Person in an orange cap in a grassy clearing"],
  ["pxl-20210902-162624702_orig.jpg", "Person in a cap in a leafy woodland"],
  ["screen-shot-2019-01-31-at-1-51-33-pm.png", "Person standing beside an open equipment cabinet"],
  ["screen-shot-2019-01-31-at-1-52-37-pm.png", "Person standing beside a tree in a sunlit forest"],
  ["screen-shot-2019-01-31-at-11-32-44-am.png", "Three people with a long sampling pole on a raft"],
  ["screen-shot-2019-01-31-at-11-53-45-am.png", "Person standing in shallow water on a calm lake"],
  ["screen-shot-2019-02-02-at-11-06-59-pm.png", "Person working with tools and sample containers at a lab bench"],
  ["screen-shot-2019-02-02-at-2-19-19-pm_orig.png", "Panoramic view of a lake ringed by conifers"],
  ["screen-shot-2019-02-02-at-2-19-38-pm_orig.png", "People handling a long pole from a small raft on a lake"],
  ["screen-shot-2019-02-02-at-2-19-53-pm_orig.png", "Panoramic view of fieldworkers beside a lake under a cloudy sky"],
  ["screen-shot-2019-02-02-at-2-20-19-pm_orig.png", "Hand outline on a rough rock surface"],
  ["screen-shot-2019-02-02-at-2-20-43-pm_orig.png", "White inflatable raft on calm water near a wooded shore"],
  ["screen-shot-2019-02-02-at-2-20-57-pm_orig.png", "Still lake reflecting a forested shore"],
  ["screen-shot-2019-02-02-at-2-21-09-pm_orig.png", "Shallow pond surrounded by wooded hills"],
  ["screen-shot-2019-02-02-at-2-21-23-pm_orig.png", "Lightning striking beyond a dark forested ridge"],
  ["screen-shot-2019-02-02-at-2-21-39-pm_orig.png", "Small lake amid sparse trees below a pale mountain ridge"],
  ["screen-shot-2019-02-02-at-2-21-50-pm_orig.png", "Three people in hard hats talking in a forest"],
  ["screen-shot-2019-02-08-at-12-19-01-pm.png", "People on a boat with sampling equipment extended over a lake"],
];

const gallery = document.getElementById('photo-gallery');
const frame = gallery.querySelector('.photo-gallery-frame');
const image = frame.querySelector('img');
const controls = gallery.querySelector('.photo-gallery-controls');
const rotationButton = controls.querySelector('[data-gallery-rotation]');
const pauseIcon = rotationButton.querySelector('[data-gallery-pause]');
const playIcon = rotationButton.querySelector('[data-gallery-play]');
const count = controls.querySelector('.photo-gallery-count');
const status = gallery.querySelector('.photo-gallery-status');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let currentPhoto = 0;
let playing = !reducedMotion.matches;
let inView = false;
let hovering = false;
let timer;

function stepPhoto(step, announce = false) {
  currentPhoto = (currentPhoto + step + photos.length) % photos.length;
  const [filename, description] = photos[currentPhoto];
  image.src = 'assets/images/gallery/' + encodeURIComponent(filename);
  image.alt = description;
  count.textContent = `${currentPhoto + 1} / ${photos.length}`;
  if (announce) status.textContent = `Photo ${currentPhoto + 1} of ${photos.length}. ${description}`;
}

function updateRotation() {
  clearInterval(timer);
  rotationButton.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
  pauseIcon.toggleAttribute('hidden', !playing);
  playIcon.toggleAttribute('hidden', playing);
  if (playing && inView && !hovering && !document.hidden) {
    timer = setInterval(() => stepPhoto(1), 5000);
  }
}

rotationButton.addEventListener('click', () => {
  playing = !playing;
  updateRotation();
});

for (const button of controls.querySelectorAll('[data-gallery-step]')) {
  button.addEventListener('click', () => {
    playing = false;
    updateRotation();
    stepPhoto(Number(button.dataset.galleryStep), true);
  });
}

controls.addEventListener('focusin', event => {
  if (event.target.matches(':focus-visible') && !controls.contains(event.relatedTarget)) {
    playing = false;
    updateRotation();
  }
});

frame.addEventListener('pointerenter', event => {
  if (event.pointerType === 'touch') return;
  hovering = true;
  updateRotation();
});

frame.addEventListener('pointerleave', () => {
  hovering = false;
  updateRotation();
});

reducedMotion.addEventListener('change', event => {
  if (event.matches) playing = false;
  updateRotation();
});

document.addEventListener('visibilitychange', updateRotation);
new IntersectionObserver(([entry]) => {
  inView = entry.intersectionRatio >= .25;
  updateRotation();
}, {threshold: .25}).observe(frame);

count.textContent = `1 / ${photos.length}`;
updateRotation();
controls.hidden = false;
