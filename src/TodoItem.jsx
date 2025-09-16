// src/TodoItem.jsx
import React from 'react';
import { motion } from 'framer-motion';

export function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <motion.li
      layout // This smoothly animates the item when the list re-orders
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8 }} // Animation when item is removed
      transition={{ duration: 0.4, ease: 'easeOut' }}
      onClick={() => onToggle(todo.id, todo.is_complete)}
      className={`flex items-center justify-between p-4 rounded-lg cursor-pointer ${
        todo.is_complete ? 'bg-green-800/50 text-slate-500 line-through' : 'bg-slate-700 text-white hover:bg-slate-600'
      }`}
    >
      <span className="flex-grow">{todo.task}</span>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete(todo.id);
        }}
        className="text-red-500 hover:text-red-400 transition-colors duration-300 font-bold ml-4 px-2"
      >
        X
      </button>
    </motion.li>
  );
}

export default TodoItem;