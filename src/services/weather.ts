import axios from 'axios';

const API_URL = 'https://api.open-meteo.com/v1/forecast';

export interface WeatherData {
  time: string[];
  temperature_2m: number[];
}

export const getWeather = async () => {
  try {
    const response = await axios.get(API_URL, {
      params: {
        latitude: -6.2,
        longitude: 106.8,
        hourly: 'temperature_2m'
      }
    });
    
    return {
      times: response.data.hourly.time,
      temperatures: response.data.hourly.temperature_2m
    };
  } catch (error) {
    console.error('Error fetching weather:', error);
    throw error;
  }
};