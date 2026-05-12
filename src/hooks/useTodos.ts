import { useState, useCallback, useMemo } from 'react';
import type { Todo, TodoFilter } from '@/types';

export default function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const stored = localStorage.getItem('todos');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        return parsed.map((todo: Todo) => ({
          ...todo,
          createdAt: new Date(todo.createdAt)
        }));
      } catch {
        return [];
      }
    }
    return [];
  });

  const [filter, setFilter] = useState<TodoFilter>('all');

  const saveTodos = useCallback((newTodos: Todo[]) => {
    setTodos(newTodos);
    localStorage.setItem('todos', JSON.stringify(newTodos));
  }, []);

  const addTodo = useCallback((text: string) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text: text.trim(),
      completed: false,
      createdAt: new Date()
    };
    saveTodos([...todos, newTodo]);
  }, [todos, saveTodos]);

  const toggleTodo = useCallback((id: string) => {
    const newTodos = todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    saveTodos(newTodos);
  }, [todos, saveTodos]);

  const deleteTodo = useCallback((id: string) => {
    const newTodos = todos.filter(todo => todo.id !== id);
    saveTodos(newTodos);
  }, [todos, saveTodos]);

  const editTodo = useCallback((id: string, text: string) => {
    const newTodos = todos.map(todo =>
      todo.id === id ? { ...todo, text: text.trim() } : todo
    );
    saveTodos(newTodos);
  }, [todos, saveTodos]);

  const clearCompleted = useCallback(() => {
    const newTodos = todos.filter(todo => !todo.completed);
    saveTodos(newTodos);
  }, [todos, saveTodos]);

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed);
      case 'completed':
        return todos.filter(todo => todo.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;
    const active = total - completed;
    return { total, completed, active };
  }, [todos]);

  return {
    todos: filteredTodos,
    filter,
    stats,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    setFilter
  };
}