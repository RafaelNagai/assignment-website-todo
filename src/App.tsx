import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import TodoFilter from './components/TodoFilter';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col items-center p-4">
      <h1 className="text-5xl font-extrabold text-blue-600 dark:text-blue-400 mb-8">
        My Todo App
      </h1>
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6">
        <TodoInput />
        <TodoFilter />
        <TodoList />
      </div>
    </div>
  );
}

export default App;
