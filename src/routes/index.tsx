import { useQuery } from '@tanstack/react-query';
import { createFileRoute } from '@tanstack/react-router';
import { Loader, MoreHorizontal, PlusIcon } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import TaskMenu from '../components/task-menu';

const filterBtnData: { label: "To do" | "Done"; value: string }[] = [
  { label: 'To do', value: 'todo' },
  { label: 'Done', value: 'done' },
];

async function fetchTasks() {
  const response = await fetch('https://dummyjson.com/todos');
  const data = await response.json();
  return data.todos;
}

export const Route = createFileRoute('/')({
  component: () => <App />,
});

function App() {
  type Task = {
    id: number;
    todo: string;
    completed: boolean;
  };

  const { data: tasks, isLoading } = useQuery({
    queryFn: fetchTasks,
    queryKey: ['tasks'],
  });

  const [taskData, setTaskData] = useState<Task[]>([]);
  const [currentFilter, setCurrentFilter] = useState<string>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [showTaskMenu, setShowTaskMenu] = useState<boolean>(false);
  const [currentTaskId, setCurrentTaskId] = useState<number | null>(null);

  useEffect(() => {
    if (tasks) {
      setTaskData(tasks);
    }
  }, [tasks]);

  function handleFilterChange(value: string) {
    setCurrentFilter(value);

    if (value === 'all') {
      setTaskData(tasks || []);
    } else if (value === 'todo') {
      setTaskData(tasks?.filter((task) => !task.completed) || []);
    } else if (value === 'done') {
      setTaskData(tasks?.filter((task) => task.completed) || []);
    }
  }

  function AddTaskModal({
    open,
    onClose,
    onAdd,
  }: {
    open: boolean;
    onClose: () => void;
    onAdd: (todo: string) => void;
  }) {
    const [input, setInput] = useState('');

    function handleSubmit(e: React.FormEvent) {
      e.preventDefault();
      if (input.trim()) {
        onAdd(input.trim());
        setInput('');
        onClose();
      }
    }

    function handleDeleteTask(taskId: number) {
      setTaskData(prev => prev.filter(task => task.id !== taskId));
      setShowTaskMenu(false);
      setCurrentTaskId(null);
    }

    if (!open) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
        <div className="bg-white rounded-lg shadow-lg p-6 w-[90vw] max-w-md">
          <h2 className="text-lg font-bold mb-4">Add New Task</h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              autoFocus
              className="border rounded px-3 py-2"
              placeholder="Task description"
              value={input}
              onChange={e => setInput(e.target.value)}
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-1 rounded bg-stone-200 text-stone-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-3 py-1 rounded bg-blue-500 text-white font-semibold"
              >
                Add
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  function handleAddTask(todo: string) {
    const newTask = {
      id: Date.now(),
      todo,
      completed: false,
    };
    setTaskData(prev => [newTask, ...prev]);
  }

  if (isLoading) {
    return (
      <div className="w-full h-screen flex flex-col justify-center items-center py-16">
        <Loader className="animate-spin h-6 w-6 text-stone-500" />
        <span className="ml-2 text-[14px] text-gray-500 mt-2">Loading tasks...</span>
      </div>
    );
  }

  if (!isLoading && taskData.length === 0) {
    return (
      <div className="text-center col-span-full text-stone-400">No tasks found.</div>
    );
  }

  return (
    <div className="w-full text-center font-[Manrope]">
      <section className="flex items-center justify-between w-[90%] mx-auto mt-8">
        <span className="text-2xl font-black italic">Task Manager</span>
        <div className="flex items-center justify-center gap-2">
          {currentFilter !== 'all' && (
            <button
              onClick={() => {
                setCurrentFilter('all');
                setTaskData(tasks || []);
              }}
              className="text-sm text-stone-500 underline px-1.5 py-0.5 rounded-md"
            >
              All
            </button>
          )}
          {filterBtnData.map(filter => (
            <button
              key={filter.value}
              onClick={() => handleFilterChange(filter.value)}
              className={`border px-1.5 py-0.5 rounded-xl text-[13px] ${
                currentFilter === filter.value
                  ? 'bg-stone-800 text-white'
                  : 'border-stone-300 text-stone-500 hover:bg-stone-100 hover:text-stone-700'
              }`}
            >
              {filter.label}
            </button>
          ))}
          <button
            className="flex items-center gap-1 border border-stone-300 ml-4 bg-blue-500 px-1.5 py-0.5 rounded-md text-sm text-white font-semibold"
            onClick={() => setModalOpen(true)}
          >
            Add task <PlusIcon size={14} />
          </button>
        </div>
      </section>

      <AddTaskModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={handleAddTask}
      />

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-[90%] max-h-[100px] mx-auto mt-8">
        {taskData.map((task: Task) => (
          <div
            key={task.id}
            className="flex justify-between min-w-[200px] line-clamp-2 border border-stone-300 p-2 gap-2 rounded-xl"
          >
            <span className="flex flex-col justify-between items-start gap-2 w-[90%]">
              <p className="text-left text-[15px] font-semibold">{task.todo}</p>
              <span className="flex items-center justify-start bg-stone-50 w-fit px-1 py-0.5 rounded gap-1 text-[10px] font-semibold text-stone-500">
                <span className="flex bg-green-300 border border-stone-200 w-2.5 aspect-square rounded-full"></span>
                {task.completed ? 'Done' : 'To do'}
              </span>
            </span>
            <MoreHorizontal
              onClick={() => {
                setShowTaskMenu(true);
              }}
              size={14}
              className="text-stone-500 hover:text-stone-700"
            />
          </div>
        ))}
        {showTaskMenu && (
          <TaskMenu
            // anchorRef={null} // No anchor ref needed for this simple menu
            onClose={() => setShowTaskMenu(false)}
            open={showTaskMenu}
            currentTaskId={currentTaskId}
            setCurrentTaskId={setCurrentTaskId}
            onEdit={() => {
              setShowTaskMenu(false);
              setCurrentTaskId(task.id);
            }}
            onDelete={() => handleDeleteTask(currentTaskId)}
          />
        )}
      </section>
    </div>
  );
}
