import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../features/todos/todosSlice';
import type { RootState } from '../store';

const TodoFilter: React.FC = () => {
  const dispatch = useDispatch();
  const currentFilter = useSelector((state: RootState) => state.todos.filter);

  const handleFilterChange = (filter: 'all' | 'active' | 'completed') => {
    dispatch(setFilter(filter));
  };

  const filterButtonClass = (filter: 'all' | 'active' | 'completed') => 
    `px-4 py-2 rounded-md transition-colors duration-200 ease-in-out ${currentFilter === filter
      ? 'bg-blue-500 text-white'
      : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600'
    }`;

  return (
    <div className="flex justify-center space-x-2 mb-4">
      <button
        onClick={() => handleFilterChange('all')}
        className={filterButtonClass('all')}
      >
        All
      </button>
      <button
        onClick={() => handleFilterChange('active')}
        className={filterButtonClass('active')}
      >
        Active
      </button>
      <button
        onClick={() => handleFilterChange('completed')}
        className={filterButtonClass('completed')}
      >
        Completed
      </button>
    </div>
  );
};

export default TodoFilter;
