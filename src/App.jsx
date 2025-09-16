// src/App.jsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTodos } from './useTodos';
import { TodoList } from './TodoList';

function App() {
  const { todos, addTodo, updateTodo, deleteTodo } = useTodos();
  const [newTask, setNewTask] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newTask.trim() === '') return;
    addTodo(newTask);
    setNewTask('');
  };

  return (
    <div className="bg-slate-900 min-h-screen flex flex-col items-center pt-16 font-sans">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
        className="text-center mb-12"
      >
        <h1 className="text-5xl font-extrabold text-white mb-2">Todo List</h1>
        <p className="text-lg text-slate-400">Powered by React & Supabase</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.4 }}
        className="w-full max-w-lg mb-8"
      >
        <form className="flex gap-3" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Add a new task..."
            className="flex-grow bg-slate-800 text-white rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 px-6 rounded-lg transition-colors duration-300">
            Add
          </button>
        </form>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.6 }}
        className="w-full max-w-lg"
      >
        <TodoList todos={todos} onToggle={updateTodo} onDelete={deleteTodo} />
      </motion.div>
    </div>
  );
}

export default App;