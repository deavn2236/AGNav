'use strict';
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
let categoryIndex = 0, exampleIndex = 0;
const examplePath = (number) => `static/images/examples/${String(number).padStart(2,'0')}.webp`;

const tablist = $('.category-tabs');
AGNAV_CATEGORIES.forEach((category,index) => {
  const button = document.createElement('button');
  button.type = 'button'; button.id = `tab-${category.id}`;
  button.setAttribute('role','tab'); button.setAttribute('aria-controls','example-panel');
  button.textContent = category.name;
  button.addEventListener('click', () => { categoryIndex = index; exampleIndex = 0; renderExample(); });
  button.addEventListener('keydown', (event) => {
    const keys = ['ArrowLeft','ArrowRight','Home','End'];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    categoryIndex = event.key === 'Home' ? 0 : event.key === 'End' ? AGNAV_CATEGORIES.length-1 : (categoryIndex + (event.key === 'ArrowRight' ? 1 : -1) + AGNAV_CATEGORIES.length) % AGNAV_CATEGORIES.length;
    exampleIndex = 0; renderExample(); tablist.children[categoryIndex].focus();
  });
  tablist.append(button);
});
function renderExample() {
  const category = AGNAV_CATEGORIES[categoryIndex], example = category.examples[exampleIndex];
  [...tablist.children].forEach((tab,index) => { tab.setAttribute('aria-selected', String(index === categoryIndex)); tab.tabIndex = index === categoryIndex ? 0 : -1; });
  $('#example-panel').setAttribute('aria-labelledby',`tab-${category.id}`);
  $('#example-group').textContent = category.group;
  $('#example-title').textContent = category.description;
  $('#example-count').textContent = `${exampleIndex+1} / ${category.examples.length}`;
  $('#example-instruction').textContent = `“${example.text}”`;
  $('#example-provenance').textContent = example.paper ? 'Instruction reproduced from the manuscript’s seven-category overview.' : 'Additional illustrative instruction written for this supplied image pair.';
  const referencePath = example.paper ? `static/images/examples/paper-${category.id}-reference.webp` : examplePath(example.ref);
  const targetPath = example.paper ? `static/images/examples/paper-${category.id}-target.webp` : examplePath(example.target);
  $('#example-reference').src = referencePath; $('#example-reference').alt = example.altRef;
  $('#example-target').src = targetPath; $('#example-target').alt = example.altTarget;
  $('#reference-zoom').dataset.full = referencePath; $('#target-zoom').dataset.full = targetPath;
  $('#previous-example').disabled = category.examples.length < 2; $('#next-example').disabled = category.examples.length < 2;
}
$('#previous-example').addEventListener('click', () => { exampleIndex = (exampleIndex - 1 + AGNAV_CATEGORIES[categoryIndex].examples.length) % AGNAV_CATEGORIES[categoryIndex].examples.length; renderExample(); });
$('#next-example').addEventListener('click', () => { exampleIndex = (exampleIndex + 1) % AGNAV_CATEGORIES[categoryIndex].examples.length; renderExample(); });
renderExample();

const sceneDescriptions = {
  topdown:['Top-down textured reconstruction of an indoor HM3D scene.','A textured top-down view connects individual target objects to the surrounding indoor layout.'],
  'scene-3d':['An oblique 3D reconstruction of the indoor simulation scene.','An oblique reconstruction shows room structure and the spatial context of target instances.'],
  semantic:['A semantic map with distinct colors for annotated scene objects.','Semantic annotations provide object-level scene information for benchmark construction.'],
  occupancy:['A binary occupancy map showing the navigable floor layout.','The occupancy view abstracts the indoor layout into free space and obstacles.']
};
$$('[data-scene]').forEach(button => button.addEventListener('click', () => {
  $$('[data-scene]').forEach(b => {b.classList.toggle('active',b===button); b.setAttribute('aria-pressed',String(b===button));});
  const scene = button.dataset.scene; $('#scene-image').src=`static/images/${scene}.webp`; $('#scene-image').alt=sceneDescriptions[scene][0]; $('#scene-description').textContent=sceneDescriptions[scene][1];
}));
for (let index=1; index<=8; index++) {
  const button = document.createElement('button'); button.className='zoom-image';
  button.dataset.full=`static/images/scenes/${String(index).padStart(2,'0')}.webp`;
  button.setAttribute('aria-label',`Enlarge additional simulation scene ${index}`);
  const img=document.createElement('img'); img.src=button.dataset.full; img.alt=`Top-down reconstruction of additional indoor simulation scene ${index}.`; img.loading='lazy'; img.width=400; img.height=350;
  button.append(img); $('.scene-gallery').append(button);
}

function renderChart(metric) {
  const metricIndex=metric==='sr'?0:1;
  const sorted=[...AGNAV_RESULTS].sort((a,b)=>b.values[7][metricIndex]-a.values[7][metricIndex]);
  $('#performance-chart').replaceChildren();
  sorted.forEach(row => {
    const value=row.values[7][metricIndex];
    const item=document.createElement('div'); item.className=`chart-row${row.ours?' ours':''}`;
    const label=document.createElement('div'); label.className='chart-label'; const name=document.createElement('strong');name.textContent=row.name;const input=document.createElement('span');input.textContent=row.input;label.append(name,input);
    const track=document.createElement('div');track.className='bar-track'; const bar=document.createElement('div');bar.className='bar-fill';bar.style.width=`${value/60*100}%`;track.append(bar);
    const number=document.createElement('span');number.className='bar-value';number.textContent=`${value.toFixed(1)}%`;
    item.append(label,track,number);$('#performance-chart').append(item);
  });
  $('#performance-chart').setAttribute('aria-label',`${metric==='sr'?'Success rate':'SPL'} for ten benchmark configurations, in percent`);
  $('#metric-description').textContent=metric==='sr'?'Success rate (SR): percentage of successful navigation episodes. Higher is better.':'Success weighted by Path Length (SPL): success adjusted for navigation path efficiency. Higher is better.';
}
$$('[data-metric]').forEach(button=>button.addEventListener('click',()=>{ $$('[data-metric]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});renderChart(button.dataset.metric); }));
renderChart('sr');
AGNAV_RESULTS.forEach(row=>{
  const tr=document.createElement('tr');if(row.ours)tr.className='ours';
  const th=document.createElement('th');th.scope='row';th.textContent=`${row.name} (${row.input})`;tr.append(th);
  row.values.forEach(pair=>{const td=document.createElement('td');td.textContent=pair.map(n=>n.toFixed(1)).join(' / ');tr.append(td);});
  $('#results-table-body').append(tr);
});

const dialog=$('#image-dialog'); let imageTrigger=null;
document.addEventListener('click',event=>{
  const button=event.target.closest('.zoom-image');if(!button || !button.dataset.full)return;
  imageTrigger=button;$('#dialog-image').src=button.dataset.full;$('#dialog-image').alt=button.querySelector('img').alt;$('#dialog-caption').textContent=button.querySelector('img').alt;dialog.showModal();
});
$('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
dialog.addEventListener('close',()=>{if(imageTrigger)imageTrigger.focus({preventScroll:true});});
$('#copy-citation').addEventListener('click',async()=>{
  try {await navigator.clipboard.writeText($('#bibtex-code').textContent);$('#copy-status').textContent='BibTeX copied.';}
  catch {const range=document.createRange();range.selectNodeContents($('#bibtex-code'));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);$('#copy-status').textContent='Citation selected. Use your browser’s Copy command.';}
});
