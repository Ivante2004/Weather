import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { WeatherData, ForecastData, AnalyticsData } from '../types';

export const weatherApi = createApi({
  reducerPath: 'weatherApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3000' }), 
  endpoints: (builder) => ({
    getWeatherByCity: builder.query<WeatherData, string>({
      query: (city: string) => `weather/${city}`,
    }),
    getForecastByCity: builder.query<ForecastData, string>({
      query: (city: string) => `forecast/${city}`,
    }),
    getAnalyticsByCity: builder.query<AnalyticsData, string>({
      query: (city: string) => `analytics/${city}`,
    }),
  }),
});

export const {
  useGetWeatherByCityQuery,
  useGetForecastByCityQuery,
  useGetAnalyticsByCityQuery,
} = weatherApi;
