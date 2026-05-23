/**
 * VELORA Creative — Application entry point
 */

import { App } from './core/app.js';

App.bootstrap().catch((error) => {
  console.error('[VELORA]', error);
  document.body.insertAdjacentHTML(
    'beforeend',
    '<p style="position:fixed;bottom:1rem;left:1rem;color:#e85d2c;font-family:sans-serif;font-size:14px;">Запустите локальный сервер (см. README) для загрузки секций.</p>'
  );
});
