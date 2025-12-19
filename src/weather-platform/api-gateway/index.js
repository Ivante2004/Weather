const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');

const app = express();
app.use(cors());

// Проксирование на сервисы погоды и аналитики
app.use('/weather', createProxyMiddleware({ target: 'http://localhost:3001', changeOrigin: true }));
app.use('/forecast', createProxyMiddleware({ target: 'http://localhost:3001', changeOrigin: true }));
app.use('/analytics', createProxyMiddleware({ target: 'http://localhost:3002', changeOrigin: true }));

app.listen(3000, () => {
  console.log('API Gateway запущен на порту 3000');
});
