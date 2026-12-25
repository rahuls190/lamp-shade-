// Serves the lamp shade workbench at lampshade.huescript.com.
import page from '../site/index.html'
import parts from '../site/hardware.json'

const FILES = {
  '/': [page, 'text/html; charset=utf-8'],
  '/index.html': [page, 'text/html; charset=utf-8'],
  '/hardware.json': [parts, 'application/json; charset=utf-8'],
}

export default {
  fetch(request) {
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method not allowed', { status: 405 })
    const file = FILES[new URL(request.url).pathname]
    if (!file) return new Response('Not found', { status: 404 })
    return new Response(request.method === 'HEAD' ? null : file[0], {
      headers: {
        'content-type': file[1],
        'cache-control': 'public, max-age=0, must-revalidate',
        'x-content-type-options': 'nosniff',
        'referrer-policy': 'strict-origin-when-cross-origin',
      },
    })
  },
}
