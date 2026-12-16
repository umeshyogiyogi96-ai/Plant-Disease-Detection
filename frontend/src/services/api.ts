import axios from 'axios';
import { DiseaseResult } from '../types/disease';

const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '');

export const detectDisease = async (imageFile: File): Promise<DiseaseResult> => {
  const formData = new FormData();
  formData.append('file', imageFile);

  try {
    const response = await axios.post<DiseaseResult>(
      `${API_BASE_URL}/api/detect`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    return response.data;
  } catch (err: unknown) {
    // Extract the exact error message from the backend (e.g. "No leaf is found.")
    if (axios.isAxiosError(err) && err.response?.data?.error) {
      throw new Error(err.response.data.error);
    }
    throw err;
  }
};
