import React from 'react';
import { useSelector } from 'react-redux';
import TodoItem from './TodoItem';
import type { RootState } from '../store';

const TodoList: React.FC = () => {
  const todos = useSelector((state: RootState) => state.todos.todos);
  const filter = useSelector((state: RootState) => state.todos.filter);

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'all') return true;
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <ul className="bg-white dark:bg-gray-800 shadow-lg rounded-xl overflow-hidden divide-y divide-gray-200 dark:divide-gray-700 mt-6">
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
};

export default TodoList;
