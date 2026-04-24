import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

export type task ={ 
    id: number;
    name: string;
    description: string;   
    dueDate: string;
}

type taskState = {
    tasks: task[];
    setTasks: (tasks: task[]) => void;
    removeTask: (task: task) => void;
    addTask: (task: task) => void;
}

export const useTaskStore = create<taskState>()(
    devtools(
        (set) => ({
        tasks: [],
        setTasks: (tasks) => set({ tasks }, false, 'setTasks'),
        removeTask: (task) => set((state) => ({ tasks: state.tasks.filter((t) => t.id !== task.id) }), false,  'removeTask'),
        addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] }) , false, 'addTask'),
    }),
    { name: 'task-store' })
);