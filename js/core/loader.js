/**
 * Loads HTML partials into mount points
 */

import { PARTIALS } from '../config/constants.js';

async function fetchPartial(path) {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Failed to load partial: ${path} (${response.status})`);
  }
  return response.text();
}

export async function loadLayout() {
  const headerMount = document.getElementById('app-header');
  const mainMount = document.getElementById('app-main');
  const footerMount = document.getElementById('app-footer');

  if (!headerMount || !mainMount || !footerMount) {
    throw new Error('Missing layout mount points in index.html');
  }

  const [headerHtml, ...sectionPaths] = [
    PARTIALS.header,
    ...PARTIALS.sections,
  ];

  headerMount.innerHTML = await fetchPartial(headerHtml);

  for (const path of sectionPaths) {
    mainMount.insertAdjacentHTML('beforeend', await fetchPartial(path));
  }

  footerMount.innerHTML = await fetchPartial(PARTIALS.footer);
}
