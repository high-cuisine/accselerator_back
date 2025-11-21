const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Счетчики запросов
let requestCount = 0;
let startTime = Date.now();

// Middleware для логирования
app.use((req, res, next) => {
  requestCount++;
  const now = new Date().toISOString();
  console.log(`[${now}] ${req.method} ${req.path} - Total requests: ${requestCount}`);
  next();
});

// Простой JSON body parser
app.use(express.json());

// Основной эндпоинт
app.get('/', (req, res) => {
  res.json({
    message: 'Backend server is running',
    uptime: Math.floor((Date.now() - startTime) / 1000),
    totalRequests: requestCount
  });
});

// Эндпоинт для CPU-интенсивных операций
app.get('/heavy', (req, res) => {
  // Имитация тяжелой операции
  let sum = 0;
  for (let i = 0; i < 1000000; i++) {
    sum += i;
  }
  res.json({
    message: 'Heavy operation completed',
    result: sum,
    totalRequests: requestCount
  });
});

// Эндпоинт с задержкой
app.get('/slow', (req, res) => {
  setTimeout(() => {
    res.json({
      message: 'Slow response completed',
      totalRequests: requestCount
    });
  }, 1000);
});

// Эндпоинт для получения статистики
app.get('/stats', (req, res) => {
  const uptime = Math.floor((Date.now() - startTime) / 1000);
  const rps = requestCount / uptime || 0;
  
  res.json({
    uptime: uptime,
    totalRequests: requestCount,
    requestsPerSecond: rps.toFixed(2),
    status: 'running'
  });
});

// POST эндпоинт
app.post('/data', (req, res) => {
  res.json({
    message: 'Data received',
    receivedData: req.body,
    totalRequests: requestCount
  });
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Started at: ${new Date().toISOString()}`);
});

