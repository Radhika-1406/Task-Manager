'use client';

import { useState, useEffect } from 'react';
import { useTaskStore } from '@/store/taskStore';

export default function TaskManager() {
  const { tasks, activeFilter, addTask, toggleDone, setFilter } = useTaskStore();
  const [isMounted, setIsMounted] = useState(false);
  
  // Form state
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('');
  const [error, setError] = useState('');

  // Hydration fix for Zustand persist
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Task title is required.');
      return;
    }
    if (!priority) {
      setError('Please select a priority.');
      return;
    }
    addTask(title.trim(), priority);
    setTitle('');
    setPriority('');
    setError('');
  };

  const filteredTasks = tasks.filter((task) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'pending') return task.status === 'Pending';
    if (activeFilter === 'done') return task.status === 'Done';
    return true;
  });

  const getPriorityColor = (level) => {
    switch (level) {
      case 'High':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low':
      default:
        return 'bg-green-100 text-green-700 border-green-200';
    }
  };

  if (!isMounted) {
    return null; // or a loading spinner
  }

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-2xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900">Task Manager</h1>
          <p className="mt-2 text-sm text-neutral-500">Organize your workflow effortlessly.</p>
        </div>

        {/* Add Task Form */}
        <form onSubmit={handleAddTask} className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label htmlFor="title" className="block text-sm font-medium text-neutral-700 mb-1">
                Task Title
              </label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (error) setError('');
                }}
                className={`block w-full rounded-xl border-0 py-2.5 px-3.5 text-neutral-900 shadow-sm ring-1 ring-inset focus:ring-2 focus:ring-inset sm:text-sm sm:leading-6 transition-all ${
                  error ? 'ring-red-300 focus:ring-red-500' : 'ring-neutral-300 focus:ring-blue-600'
                }`}
                placeholder="What needs to be done?"
              />
              {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
            </div>
            <div className="w-full sm:w-40">
              <label htmlFor="priority" className="block text-sm font-medium text-neutral-700 mb-1">
                Priority
              </label>
              <select
                id="priority"
                value={priority}
                onChange={(e) => {
                  setPriority(e.target.value);
                  if (error) setError('');
                }}
                className="block w-full rounded-xl border-0 py-3 px-3.5 text-neutral-900 shadow-sm ring-1 ring-inset ring-neutral-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 bg-white"
              >
                <option value="">Select Priority</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>
          <div className="mt-5 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors"
            >
              Add Task
            </button>
          </div>
        </form>

        {/* Task List Section */}
        <div className="space-y-6">
          {/* Filters */}
          <div className="flex justify-center sm:justify-start gap-2 border-b border-neutral-200 pb-4">
            {['all', 'pending', 'done'].map((filter) => (
              <button
                key={filter}
                onClick={() => setFilter(filter)}
                className={`capitalize px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  activeFilter === filter
                    ? 'bg-neutral-900 text-white shadow-md'
                    : 'bg-transparent text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Tasks */}
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-neutral-200 border-dashed">
              <svg className="mx-auto h-12 w-12 text-neutral-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
              <h3 className="mt-2 text-sm font-semibold text-neutral-900">No tasks found</h3>
              <p className="mt-1 text-sm text-neutral-500">
                {activeFilter === 'all' ? "Get started by creating a new task above." : `You have no ${activeFilter} tasks.`}
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {filteredTasks.map((task) => (
                <li
                  key={task.id}
                  className={`group flex items-center justify-between p-4 rounded-2xl border transition-all ${
                    task.status === 'Done'
                      ? 'bg-neutral-50 border-neutral-200 opacity-75'
                      : 'bg-white border-neutral-200 shadow-sm hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => toggleDone(task.id)}
                      className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                        task.status === 'Done'
                          ? 'bg-blue-600 border-blue-600'
                          : 'bg-transparent border-neutral-300 hover:border-blue-600'
                      }`}
                    >
                      {task.status === 'Done' && (
                        <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                    <div className="flex flex-col">
                      <span
                        className={`text-sm font-medium transition-colors ${
                          task.status === 'Done' ? 'text-neutral-400 line-through' : 'text-neutral-900'
                        }`}
                      >
                        {task.title}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getPriorityColor(
                        task.priority
                      )}`}
                    >
                      {task.priority}
                    </span>
                    <span className="text-xs font-medium text-neutral-400 w-16 text-right">
                      {task.status}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
