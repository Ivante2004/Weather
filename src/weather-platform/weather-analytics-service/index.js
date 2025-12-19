const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());

app.get('/analytics/:city', async (req, res) => {
  try {
    const { city } = req.params;
    const forecastResponse = await axios.get(`http://localhost:3001/forecast/${city}`);
    const forecastData = forecastResponse.data;

    // Анализ: средняя температура за день
    const dailyTemperatures = {};
    forecastData.list.forEach((item) => {
      const date = item.dt_txt.split(' ')[0];
      if (!dailyTemperatures[date]) {
        dailyTemperatures[date] = [];
      }
      dailyTemperatures[date].push(item.main.temp);
    });

    const averageTemperatures = {};
    for (const date in dailyTemperatures) {
      const temps = dailyTemperatures[date];
      averageTemperatures[date] = temps.reduce((a, b) => a + b, 0) / temps.length;
    }

    res.json({ city, averageTemperatures });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Ошибка при анализе данных' });
  }
});

app.listen(3002, () => {
  console.log('Weather Analytics Service запущен на порту 3002');
});
