'use strict';
const AGNAV_ICONS = {
  scene:'M3 10 12 4l9 6v11H3V10Zm6 11v-7h6v7M3 10l9 6 9-6',
  target:'M21 12a9 9 0 1 1-9-9m6 9a6 6 0 1 1-6-6m0 6 9-9m-5 0h5v5',
  image:'M3 5h18v14H3V5Zm0 10 5-5 5 5 3-3 5 5M16 8h.01',
  route:'M6 3a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm12 12a3 3 0 1 1 0 6 3 3 0 0 1 0-6ZM6 9v8a3 3 0 0 0 3 3h2m7-5V7a3 3 0 0 0-3-3h-2',
  chair:'M6 3h12v11H6V3Zm-2 11h16v4H4v-4Zm2 4v4m12-4v4M8 7h8',
  sofa:'M6 12V6h12v6M3 12h4v4h10v-4h4v8H3v-8Zm2 8v2m14-2v2',
  plant:'M7 15h10l-2 7H9l-2-7Zm5 0V5m0 6C5 11 3 7 4 3c5 0 8 2 8 7m0-2c2-4 5-5 9-4 0 5-3 9-9 9',
  bed:'M3 20V7m18 13V10M3 16h18v4M3 10h18v6H3v-6Zm3 0V7h5v3m2 0V7h5v3',
  toilet:'M5 3h7v8H5V3Zm0 8h15c0 5-3 7-7 7H9c-3 0-4-3-4-7Zm4 7v4h9v-4M8 6h1',
  tv:'M3 5h18v13H3V5Zm5 17h8m-4-4v4M8 2l4 3 4-3',
  color:'M12 3a9 9 0 1 0 0 18h2a2 2 0 0 0 0-4h-1a2 2 0 0 1 0-4h5a3 3 0 0 0 3-3c0-4-4-7-9-7ZM7 8h.01M11 6h.01M16 8h.01M6 13h.01',
  material:'m3 8 9-5 9 5-9 5-9-5Zm0 5 9 5 9-5M3 18l9 5 9-5',
  pattern:'M3 3h18v18H3V3Zm6 0v18m6-18v18M3 9h18M3 15h18',
  geometry:'m4 7 9-4 7 5-3 12-10 1L4 7Zm0 0 10 3 6-2M14 10l3 10M7 21l7-11',
  state:'M3 6h18v12H3V6Zm13 3v6m-4-3H7m2-2v4',
  component:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z',
  context:'M5 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm14 14a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM6 7l11 10M14 3h7v7M3 14v7h7'
};
function agnavIcon(name, className='') {
  return `<svg class="line-icon ${className}" viewBox="0 0 24 24" aria-hidden="true"><path d="${AGNAV_ICONS[name] || AGNAV_ICONS.target}"/></svg>`;
}
