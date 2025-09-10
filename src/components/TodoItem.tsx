import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { deleteTodo, toggleTodo, editTodo } from '../features/todos/todosSlice';

interface TodoItemProps {
  todo: {
    id: string;
    text: string;
    completed: boolean;
  };
}

const TodoItem: React.FC<TodoItemProps> = ({ todo }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const dispatch = useDispatch();

  const handleEdit = () => {
    if (editText.trim() && editText !== todo.text) {
      dispatch(editTodo({ id: todo.id, text: editText }));
    }
    setIsEditing(false);
  };

  return (
    <li className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 border-b last:border-b-0 border-gray-200 dark:border-gray-700">
      <div className="flex items-center flex-grow">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => dispatch(toggleTodo(todo.id))}
          className="form-checkbox h-6 w-6 text-blue-500 rounded-full border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 focus:ring-blue-400 focus:ring-2 transition-all duration-200 cursor-pointer"
        />
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleEdit}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleEdit();
              }
            }}
            className="ml-4 flex-grow p-2 text-lg border-b-2 border-blue-400 focus:outline-none bg-transparent dark:text-gray-100 transition-colors duration-200"
            autoFocus
          />
        ) : (
          <span
            className={`ml-4 text-lg font-medium text-gray-900 dark:text-gray-100 ${todo.completed ? 'line-through text-gray-500 dark:text-gray-400 italic' : ''} flex-grow`}
            onDoubleClick={() => setIsEditing(true)}
          >
            {todo.text}
          </span>
        )}
      </div>
      <div className="flex items-center space-x-3 ml-4">
        {isEditing ? (
          <button
            onClick={handleEdit}
            className="px-4 py-2 text-sm font-semibold bg-green-500 text-white dark:bg-green-600 dark:text-white rounded-lg hover:bg-green-600 dark:hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 transition-colors duration-200 shadow-sm"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="px-4 py-2 text-sm font-semibold bg-yellow-500 text-white dark:bg-yellow-600 dark:text-white rounded-lg hover:bg-yellow-600 dark:hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-colors duration-200 shadow-sm"
          >
            Edit
          </button>
        )}
        <button
          onClick={() => dispatch(deleteTodo(todo.id))}
          className="px-4 py-2 text-sm font-semibold bg-red-500 text-white dark:bg-red-600 dark:text-white rounded-lg hover:bg-red-600 dark:hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400 transition-colors duration-200 shadow-sm"
        >
          Delete
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
