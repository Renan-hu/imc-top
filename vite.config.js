import { defineConfig } from 'vite';
import imcHandler from './api/imc.js';

function adicionarApiImc(server) {
  server.middlewares.use((req, res, next) => {
    if (req.url?.split('?')[0] === '/api/imc') return imcHandler(req, res);
    next();
  });
}

export default defineConfig({
  plugins: [{
    name: 'api-imc-local',
    configureServer: adicionarApiImc,
    configurePreviewServer: adicionarApiImc,
  }]
});
