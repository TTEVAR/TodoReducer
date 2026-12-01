import { useCallback, useReducer } from 'react';

export type Todo = {
  id: string;
  title: string;
  done: boolean;
};

type Action =
  | { type: 'add'; title: string }
  | { type: 'toggle'; id: string }
  | { type: 'remove'; id: string };

function todosReducer(todos: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case 'add':
      return [
        ...todos,
        { id: `${Date.now()}-${Math.random()}`, title: action.title, done: false },
      ];
    case 'toggle':
      return todos.map(todo =>
        todo.id === action.id ? { ...todo, done: !todo.done } : todo
      );
    case 'remove':
      return todos.filter(todo => todo.id !== action.id);
  }
}

export function useTodos() {
  const [todos, dispatch] = useReducer(todosReducer, []);

  const addTodo = useCallback((title: string) => {
    dispatch({ type: 'add', title });
  }, []);

  const toggleTodo = useCallback((id: string) => {
    dispatch({ type: 'toggle', id });
  }, []);

  const deleteTodo = useCallback((id: string) => {
    dispatch({ type: 'remove', id });
  }, []);

  return { todos, addTodo, toggleTodo, deleteTodo };
}