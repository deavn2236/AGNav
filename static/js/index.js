'use strict';

const $ = (selector) => document.querySelector(selector);

// Keep the repository link on the current host's review or public version.
// Unknown hosts and previews retain the local README link.
function linkProjectRepository({ hostname, pathname }) {
  const link = $('#project-code');
  if (hostname === 'anonymous.4open.science') {
    const review = pathname.match(/^\/w\/([\w.-]+)\//);
    if (review) link.href = `/r/${review[1]}/`;
  } else {
    const owner = hostname.match(/^([a-z0-9-]+)\.github\.io$/i);
    const project = pathname.match(/^\/([\w.-]+)\//);
    if (owner && project) link.href = `https://github.com/${owner[1]}/${project[1]}`;
  }
}
if (window.location) linkProjectRepository(window.location);

function imageButton(path, alt, width, height, label) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'zoom-image';
  button.dataset.full = path;
  button.setAttribute('aria-label', label);
  const img = document.createElement('img');
  img.src = path;
  img.alt = alt;
  img.width = width;
  img.height = height;
  img.loading = 'lazy';
  button.append(img);
  return button;
}

// All environments are displayed together, as the source of the dataset.
document.querySelectorAll('[data-scenes]').forEach(group => {
  group.dataset.scenes.split(',').forEach(index => {
    const path = `static/images/scenes/${String(index).padStart(2, '0')}.webp`;
    group.append(imageButton(path, `Top-down reconstruction of HM3D simulation environment ${index}.`, 400, 350, `Enlarge simulation environment ${index}`));
  });
});

// Every category and every reference–target pair is visible simultaneously.
const examplePath = (number) => `static/images/examples/${String(number).padStart(2, '0')}.webp`;
AGNAV_CATEGORIES.forEach((category) => {
  const anchor = document.createElement('a');
  anchor.href = `#category-${category.id}`;
  anchor.textContent = category.name;
  $('.category-index').append(anchor);

  const section = document.createElement('section');
  section.className = 'example-category';
  const style=AGNAV_STATISTICS.modifications.find(item=>item.id===category.id);
  section.style.setProperty('--category-color',style.color);
  section.id = `category-${category.id}`;
  section.setAttribute('aria-labelledby', `title-${category.id}`);

  const heading = document.createElement('div');
  heading.className = 'category-heading';
  const title = document.createElement('h3');
  title.id = `title-${category.id}`;
  title.textContent = category.name;
  title.insertAdjacentHTML('afterbegin',agnavIcon(category.id));
  const group = document.createElement('span');
  group.className = 'category-group';
  group.textContent = `${category.group} · ${category.examples.length} examples`;
  heading.append(title, group);
  const grid = document.createElement('div');
  grid.className = 'example-grid';

  category.examples.forEach((example, index) => {
    const article = document.createElement('article');
    article.className = 'example-card';
    article.setAttribute('aria-label', `${category.name}: ${example.text}`);
    const labels = document.createElement('div');
    labels.className = 'pair-labels';
    const referenceLabel = document.createElement('span');
    referenceLabel.className = 'reference-text';
    referenceLabel.textContent = 'Reference image';
    const targetLabel = document.createElement('span');
    targetLabel.className = 'target-text';
    targetLabel.textContent = 'Target image';
    labels.append(referenceLabel, targetLabel);

    const pair = document.createElement('div');
    pair.className = 'example-pair';
    const referencePath = example.refPath || examplePath(example.ref);
    const targetPath = example.targetPath || examplePath(example.target);
    pair.append(
      imageButton(referencePath, example.altRef, 640, 480, `Enlarge ${category.name.toLowerCase()} reference image ${index + 1}`),
      imageButton(targetPath, example.altTarget, 640, 480, `Enlarge ${category.name.toLowerCase()} target image ${index + 1}`)
    );
    const instruction = document.createElement('div');
    instruction.className = 'example-instruction';
    const label = document.createElement('span');
    label.className = 'instruction-label';
    label.textContent = 'Modification text';
    const text = document.createElement('p');
    text.textContent = `“${example.text}”`;
    instruction.append(label, text);
    if (example.generated) {
      const note = document.createElement('span');
      note.className = 'example-source';
      note.textContent = `Supplementary ${category.id === 'geometry' ? 'geometry' : category.id} edit · AI-generated reference`;
      instruction.append(note);
    }
    article.append(labels, pair, instruction);
    grid.append(article);
  });
  section.append(heading, grid);
  $('#example-categories').append(section);
});

const dialog = $('#image-dialog');
let imageTrigger = null;
document.addEventListener('click', (event) => {
  const button = event.target.closest('.zoom-image');
  if (!button?.dataset.full) return;
  imageTrigger = button;
  const alt = button.querySelector('img').alt;
  $('#dialog-image').src = button.dataset.full;
  $('#dialog-image').alt = alt;
  $('#dialog-original').href = button.dataset.full;
  $('#dialog-caption').textContent = alt;
  dialog.showModal();
});
$('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => imageTrigger?.focus({ preventScroll: true }));
