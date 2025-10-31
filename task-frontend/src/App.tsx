import React, { useState, useEffect } from 'react';
import TaskList from './TaskList';
import TaskForm from './TaskForm';
import { TaskItem, FilterType } from './types';
import { fetchTasks, createTask, updateTask, deleteTask } from './api';
import './App.css';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load tasks from localStorage on initial render
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
      setLoading(false);
    } else {
      loadTasks();
    }
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const data = await fetchTasks();
      setTasks(data);
      setError(null);
    } catch (err) {
      console.error('Failed to fetch tasks:', err);
      setError('Failed to load tasks. Using local storage instead.');
      // If API fails, use mock data
      setTasks([
        { id: '1', description: 'Learn React', isCompleted: false },
        { id: '2', description: 'Build a task app', isCompleted: true }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (description: string) => {
    try {
      const newTask = await createTask(description);
      setTasks([...tasks, newTask]);
    } catch (err) {
      console.error('Failed to create task:', err);
      // Optimistic UI update even if API fails
      const mockTask: TaskItem = {
        id: Date.now().toString(),
        description,
        isCompleted: false
      };
      setTasks([...tasks, mockTask]);
    }
  };

  const handleToggleComplete = async (task: TaskItem) => {
    const updatedTask = { ...task, isCompleted: !task.isCompleted };
    
    // Optimistic UI update
    setTasks(tasks.map(t => t.id === task.id ? updatedTask : t));
    
    try {
      await updateTask(updatedTask);
    } catch (err) {
      console.error('Failed to update task:', err);
      // Revert on error
      setTasks(tasks.map(t => t.id === task.id ? task : t));
    }
  };

  const handleDeleteTask = async (id: string) => {
    // Optimistic UI update
    const previousTasks = [...tasks];
    setTasks(tasks.filter(task => task.id !== id));
    
    try {
      await deleteTask(id);
    } catch (err) {
      console.error('Failed to delete task:', err);
      // Revert on error
      setTasks(previousTasks);
    }
  };

  return (
    <div className="container task-container">
      <h1 className="text-center my-4">Task Manager</h1>
      
      {error && <div className="alert alert-warning">{error}</div>}
      
      <TaskForm onAddTask={handleAddTask} />
      
      <div className="filter-buttons d-flex justify-content-center mb-4">
        <div className="btn-group" role="group">
          <button 
            className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={`btn ${filter === 'active' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setFilter('active')}
          >
            Active
          </button>
          <button 
            className={`btn ${filter === 'completed' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>
      </div>
      
      {loading ? (
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <TaskList 
          tasks={tasks} 
          filter={filter}
          onToggleComplete={handleToggleComplete}
          onDeleteTask={handleDeleteTask}
        />
      )}
      
      <div className="text-center mt-4 text-muted">
        <p>{tasks.filter(t => !t.isCompleted).length} tasks left to complete</p>
      </div>
    </div>
  );
};

export default App;