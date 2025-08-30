import AsyncStorage from '@react-native-async-storage/async-storage';
import { Todo } from '../types';

const STORAGE_KEY = 'todos';

export const saveTodos = async (todos: Todo[]) => {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
};

export const loadTodos = async (): Promise<Todo[]> => {
  const data = await AsyncStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};
