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
    `px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 shadow-sm ${currentFilter === filter
      ? 'bg-blue-600 text-white shadow-blue-500/50 transform scale-105'
      : 'bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600'
    }`;

  return (
    <div className="flex justify-center space-x-3 mb-4 mt-4">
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
