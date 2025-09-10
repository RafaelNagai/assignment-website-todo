import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import TodoFilter from './components/TodoFilter';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-indigo-600 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 font-sans">
      <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-8 drop-shadow-lg">
        My Awesome Todo App
      </h1>
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-6 sm:p-8 space-y-6 transform transition-all duration-300 hover:scale-105">
        <TodoInput />
        <TodoFilter />
        <TodoList />
      </div>
    </div>
  );
}

export default App;
