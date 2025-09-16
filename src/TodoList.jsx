// src/TodoList.jsx
import React from 'react';
import { TodoItem } from './TodoItem';
import { AnimatePresence } from 'framer-motion';

export function TodoList({ todos, onToggle, onDelete }) {
  return (
    <div className="w-full max-w-lg bg-slate-800 rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-white mb-4">Tasks</h2>
      <ul className="space-y-3">
        <AnimatePresence>
          {todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}

export default TodoList;