import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import uuid from 'react-native-uuid';
import { isSameDay, parseISO } from 'date-fns';

export const useAppStore = create(
    persist(
        (set, get) => ({
            tasks: [],
            events: [],

            // Actions
            addTask: (task) => set((state) => ({
                tasks: [...state.tasks, { id: uuid.v4(), isCompleted: false, type: 'task', ...task }]
            })),

            updateTask: (id, updates) => set((state) => ({
                tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t))
            })),

            deleteTask: (id) => set((state) => ({
                tasks: state.tasks.filter((t) => t.id !== id)
            })),

            toggleTaskCompletion: (id) => set((state) => ({
                tasks: state.tasks.map((t) => (t.id === id ? { ...t, isCompleted: !t.isCompleted } : t))
            })),

            addEvent: (event) => set((state) => ({
                events: [...state.events, { id: uuid.v4(), type: 'event', ...event }]
            })),

            updateEvent: (id, updates) => set((state) => ({
                events: state.events.map((e) => (e.id === id ? { ...e, ...updates } : e))
            })),

            deleteEvent: (id) => set((state) => ({
                events: state.events.filter((e) => e.id !== id)
            })),

            // Selectors
            getItemsForDate: (date) => {
                const { tasks, events } = get();
                // Filter tasks/events for the specific date
                const dayTasks = tasks.filter(t => isSameDay(new Date(t.date), date));
                const dayEvents = events.filter(e => isSameDay(new Date(e.start), date));

                return [...dayTasks, ...dayEvents].sort((a, b) => {
                    // Sort by start time
                    const timeA = a.type === 'task' ? new Date(a.date).getTime() : new Date(a.start).getTime();
                    const timeB = b.type === 'task' ? new Date(b.date).getTime() : new Date(b.start).getTime();
                    return timeA - timeB;
                });
            },

            rescheduleOverdueTasks: () => set((state) => {
                const now = new Date();
                const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());

                const updatedTasks = state.tasks.map(t => {
                    const taskDate = new Date(t.date);
                    if (!t.isCompleted && taskDate < startOfToday) {
                        const newDate = new Date(startOfToday);
                        newDate.setHours(9, 0, 0, 0);
                        return { ...t, date: newDate.toISOString() };
                    }
                    return t;
                });

                return { tasks: updatedTasks };
            })
        }),
        {
            name: 'app-storage',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);
