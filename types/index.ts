export type Todo = {
  id: string;
  text: string;
  completed: boolean;
};

export type Filter = 'All' | 'Active' | 'Completed';
