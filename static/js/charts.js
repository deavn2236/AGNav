'use strict';
(() => {
  const format = new Intl.NumberFormat('en-US');
  document.querySelectorAll('.dataset-summary [data-icon]').forEach(item => item.insertAdjacentHTML('afterbegin',agnavIcon(item.dataset.icon)));
  const width=620,height=340,left=58,right=18,top=30,bottom=72,plotHeight=height-top-bottom;
  const max=4000000,step=(width-left-right)/6;
  let content=`<svg viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="objects-chart-title objects-chart-description"><title id="objects-chart-title">Navigation episodes by object category</title><desc id="objects-chart-description">${AGNAV_STATISTICS.objects.map(o=>`${o.name}: ${format.format(o.count)}`).join('; ')}. Vertical axis: number of episodes, from zero to four million.</desc>`;
  for(let n=0;n<=4;n++){
    const y=top+plotHeight-(n/4)*plotHeight;
    content+=`<line x1="${left}" x2="${width-right}" y1="${y}" y2="${y}" class="chart-grid"/><text x="${left-12}" y="${y+5}" text-anchor="end" class="axis-label">${n===0?'0':`${n}M`}</text>`;
  }
  AGNAV_STATISTICS.objects.forEach((item,index)=>{
    const x=left+step*index+step*.2,bw=step*.6,bh=item.count/max*plotHeight,y=top+plotHeight-bh;
    content+=`<g class="object-bar" tabindex="0" aria-label="${item.name}: ${format.format(item.count)} episodes"><title>${item.name}: ${format.format(item.count)} episodes</title><rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="3" fill="${index===0?'#537da7':'#88a4bf'}"/><text x="${x+bw/2}" y="${y-10}" text-anchor="middle" class="bar-count">${(item.count/1000000).toFixed(2)}M</text><g transform="translate(${x+bw/2-11} ${height-bottom+17})" class="category-chart-icon"><path d="${AGNAV_ICONS[item.icon]}"/></g><text x="${x+bw/2}" y="${height-12}" text-anchor="middle" class="object-label">${item.name}</text></g>`;
  });
  content+='</svg>';
  content+=`<div class="mobile-object-chart">${AGNAV_STATISTICS.objects.map(item=>`<div class="mobile-bar-row"><div>${agnavIcon(item.icon)}<span>${item.name}</span><strong>${format.format(item.count)}</strong></div><span class="mobile-bar-track"><span style="width:${item.count/max*100}%"></span></span></div>`).join('')}</div>`;
  document.querySelector('#object-distribution').innerHTML=content;
  let x=0;
  let stacked='<svg viewBox="0 0 1080 55" role="img" aria-label="Proportion of episodes in each of the seven modification categories">';
  AGNAV_STATISTICS.modifications.forEach(item=>{
    const w=item.count/AGNAV_STATISTICS.total*1080;
    const pct=item.count/AGNAV_STATISTICS.total*100;
    stacked+=`<g tabindex="0" aria-label="${item.name}: ${pct.toFixed(1)} percent, ${format.format(item.count)} episodes"><title>${item.name}: ${format.format(item.count)} episodes (${pct.toFixed(1)}%)</title><rect x="${x}" y="0" width="${w}" height="55" fill="${item.color}" stroke="white" stroke-width="3"/><text x="${x+w/2}" y="34" text-anchor="middle" class="stack-label">${pct.toFixed(1)}%</text></g>`;
    x+=w;
  });
  stacked+='</svg>';
  document.querySelector('#modification-chart').innerHTML=stacked;
  document.querySelector('#distribution-legend').innerHTML=AGNAV_STATISTICS.modifications.map(item=>`<div><span class="legend-swatch" style="background:${item.color}"></span><span>${item.name}</span><strong>${(item.count/AGNAV_STATISTICS.total*100).toFixed(1)}%<small>${format.format(item.count)}</small></strong></div>`).join('');
})();
