import { CheckCircle2, Circle, ExternalLink, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ProjectItem } from '../data/portfolio';

interface DemoTask {
  id: string;
  title: string;
  priority: 'High' | 'Medium' | 'Low';
  completed: boolean;
  subtasks: { id: string; label: string; done: boolean }[];
}

const INITIAL_SERENE_TASKS: DemoTask[] = [
  {
    id: 't1',
    title: 'Design Supabase schema for tasks & subtasks',
    priority: 'High',
    completed: true,
    subtasks: [
      { id: 's1', label: 'Create tasks table with RLS policy', done: true },
      { id: 's2', label: 'Add priority enum & due date index', done: true },
    ],
  },
  {
    id: 't2',
    title: 'Implement progress indicator calculation',
    priority: 'Medium',
    completed: false,
    subtasks: [
      { id: 's3', label: 'Count completed subtasks per card', done: true },
      { id: 's4', label: 'Render accessible progress bar', done: false },
    ],
  },
];

interface ProjectPreviewModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectPreviewModal({ project, onClose }: ProjectPreviewModalProps) {
  const [tasks, setTasks] = useState<DemoTask[]>(INITIAL_SERENE_TASKS);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const isSereneFocus = project.id === 'serene-focus';
  const totalTasks = tasks.length;
  const completedCount = tasks.filter((t) => t.completed).length;
  const completionPct = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  const toggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const toggleSubtask = (taskId: string, subtaskId: string) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task;
        const updatedSubtasks = task.subtasks.map((st) =>
          st.id === subtaskId ? { ...st, done: !st.done } : st,
        );
        const allDone =
          updatedSubtasks.length > 0 && updatedSubtasks.every((st) => st.done);
        return { ...task, subtasks: updatedSubtasks, completed: allDone };
      }),
    );
  };

  const handleAddDemoTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTaskTitle.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      ...prev,
      {
        id: `t-${Date.now()}`,
        title: trimmed,
        priority: 'Medium',
        completed: false,
        subtasks: [],
      },
    ]);
    setNewTaskTitle('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-preview-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
          <div>
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
              Interactive Preview · {project.year}
            </p>
            <h3
              id="project-preview-title"
              className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-100"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {isSereneFocus ? (
            <div>
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Interactive Task &amp; Subtask Demo
                </p>
                <span className="font-mono text-xs font-medium tabular-nums text-zinc-600 dark:text-zinc-400">
                  {completedCount}/{totalTasks} completed ({completionPct}%)
                </span>
              </div>

              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                <div
                  className="h-full bg-blue-600 transition-all duration-200 dark:bg-blue-500"
                  style={{ width: `${completionPct}%` }}
                />
              </div>

              <form onSubmit={handleAddDemoTask} className="mt-5 flex gap-2">
                <label htmlFor="demo-task-input" className="sr-only">
                  Add a sample task
                </label>
                <input
                  id="demo-task-input"
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="Try adding a task..."
                  className="flex-1 rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-blue-600 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 dark:bg-blue-500 dark:hover:bg-blue-600"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add Task</span>
                </button>
              </form>

              <ul className="mt-5 max-h-64 space-y-3 overflow-y-auto pr-1">
                {tasks.map((task) => (
                  <li
                    key={task.id}
                    className="rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-950"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => toggleTask(task.id)}
                        className="flex items-start gap-2.5 text-left text-sm font-medium text-zinc-900 dark:text-zinc-100"
                      >
                        {task.completed ? (
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                            aria-hidden="true"
                          />
                        ) : (
                          <Circle
                            className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400"
                            aria-hidden="true"
                          />
                        )}
                        <span className={task.completed ? 'line-through opacity-60' : ''}>
                          {task.title}
                        </span>
                      </button>
                      <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        {task.priority}
                      </span>
                    </div>

                    {task.subtasks.length > 0 && (
                      <ul className="mt-2.5 space-y-1.5 border-t border-zinc-200 pt-2.5 pl-6 dark:border-zinc-800">
                        {task.subtasks.map((subtask) => (
                          <li key={subtask.id}>
                            <button
                              type="button"
                              onClick={() => toggleSubtask(task.id, subtask.id)}
                              className="flex items-center gap-2 text-xs text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                            >
                              {subtask.done ? (
                                <CheckCircle2
                                  className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Circle className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                              )}
                              <span className={subtask.done ? 'line-through opacity-60' : ''}>
                                {subtask.label}
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {project.description}
              </p>
              <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950">
                <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                  Template Configuration
                </p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  This project slot is ready to customize in{' '}
                  <code className="font-mono text-zinc-800 dark:text-zinc-200">
                    src/data/portfolio.ts
                  </code>
                  . Add a <code className="font-mono text-zinc-800 dark:text-zinc-200">liveUrl</code>{' '}
                  property when deployed to Vercel to link directly to your hosted demo.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 bg-zinc-50 px-6 py-4 dark:border-zinc-800 dark:bg-zinc-950">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {project.techStack.join(' · ')}
          </p>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            <span>Open GitHub Repository</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
