import axios from 'axios';
import { TaskItem } from './types';

const API_URL = 'http://localhost:5000/api/tasks';

export const fetchTasks = async (): Promise<TaskItem[]> => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const createTask = async (description: string): Promise<TaskItem> => {
  const response = await axios.post(API_URL, { description, isCompleted: false });
  return response.data;
};

export const updateTask = async (task: TaskItem): Promise<void> => {
  await axios.put(`${API_URL}/${task.id}`, task);
};

export const deleteTask = async (id: string): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};