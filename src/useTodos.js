// src/useTodos.js
import { useState, useEffect, useCallback } from 'react';
import { supabase } from './supabaseClient';

export function useTodos() {
  const [todos, setTodos] = useState([]);

  const getTodos = useCallback(async () => {
    const { data, error } = await supabase.from('todos').select('*').order('created_at', { ascending: true });
    if (error) console.error('Error fetching todos:', error);
    else setTodos(data);
  }, []);

  useEffect(() => {
    getTodos();
  }, [getTodos]);

  const addTodo = async (task) => {
    const { data, error } = await supabase.from('todos').insert({ task }).select().single();
    if (error) console.error('Error inserting task:', error);
    else setTodos((prevTodos) => [...prevTodos, data]);
  };

  const updateTodo = async (id, currentState) => {
    const { error } = await supabase.from('todos').update({ is_complete: !currentState }).eq('id', id);
    if (error) console.error('Error updating task:', error);
    else setTodos((prevTodos) => prevTodos.map((todo) => (todo.id === id ? { ...todo, is_complete: !currentState } : todo)));
  };

  const deleteTodo = async (id) => {
    const { error } = await supabase.from('todos').delete().eq('id', id);
    if (error) console.error('Error deleting task:', error);
    else setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  return { todos, addTodo, updateTodo, deleteTodo };
}