const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());

const API_KEY = '7fadd29476dfee4528f7c3d671d61b0c';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

app.get('/weather/:city', async (req, res) => {
  try {
    const { city } = req.params;
    const response = await axios.get(`${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric&lang=ru`);
    res.json(response.data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Ошибка при получении данных о погоде' });
  }
});

app.get('/forecast/:city', async (req, res) => {
  try {
    const { city } = req.params;
    const response = await axios.get(`${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=ru`);
    res.json(response.data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Ошибка при получении прогноза погоды' });
  }
});

app.listen(3001, () => {
  console.log('Weather Data Service запущен на порту 3001');
});
