// src/pixabay-api.ts

import axios, { AxiosResponse } from 'axios';
import type { PixabayResponse } from './types/pixabay';

const API_KEY = '54305756-b1f6c678563832fb6d9452d9c'; // Замініть на свій ключ з https://pixabay.com/api/docs/
const BASE_URL = 'https://pixabay.com/api/';

export async function getImagesByQuery(
  query: string,
  page: number
): Promise<PixabayResponse> {
  const params = {
    key: API_KEY,
    q: query,
    image_type: 'photo',
    orientation: 'horizontal',
    safesearch: true,
    page: page,
    per_page: 15,
  };

  try {
    const response: AxiosResponse<PixabayResponse> = await axios.get(BASE_URL, {
      params,
    });

    return response.data;
  } catch (error) {
    console.error('Error fetching images:', error);
    throw error;
  }
}