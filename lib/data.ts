import { Todo } from '@/types/todo';

let todos: Todo[] = [
  {
    id: 1,
    text: "Next.js 배우기",
    completed: false,
    createdAt: new Date()
  },
  {
    id: 2,
    text: "백엔드 API 만들기",
    completed: false,
    createdAt: new Date()
  }
];

let nextId = 3;

export const getTodos = (): Todo[] => {
  return todos;
};

export const addTodo = (text: string): Todo => {
  const newTodo: Todo = {
    id: nextId++,
    text,
    completed: false,
    createdAt: new Date()
  };
  todos.push(newTodo);
  return newTodo;
};

export const updateTodo = (id: number, updates: Partial<Pick<Todo, 'text' | 'completed'>>): Todo | null => {
  const todoIndex = todos.findIndex(todo => todo.id === id);
  if (todoIndex === -1) return null;
  
  todos[todoIndex] = { ...todos[todoIndex], ...updates };
  return todos[todoIndex];
};

export const deleteTodo = (id: number): boolean => {
  const todoIndex = todos.findIndex(todo => todo.id === id);
  if (todoIndex === -1) return false;
  
  todos.splice(todoIndex, 1);
  return true;
};