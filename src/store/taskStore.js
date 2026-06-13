import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useTaskStore = create(
  persist(
    (set) => ({
      tasks: [],
      activeFilter: 'all', // 'all', 'pending', 'done'
      
      addTask: (title, priority) =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            {
              id: crypto.randomUUID(),
              title,
              priority,
              status: 'Pending',
              createdAt: Date.now(),
            },
          ],
        })),
        
      toggleDone: (id) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, status: task.status === 'Pending' ? 'Done' : 'Pending' }
              : task
          ),
        })),
        
      setFilter: (filter) => set({ activeFilter: filter }),
    }),
    {
      name: 'task-storage', // name of the item in the storage (must be unique)
    }
  )
);
