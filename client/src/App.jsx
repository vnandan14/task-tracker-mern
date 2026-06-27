import { useEffect, useMemo, useState } from "react";
import { ClipboardList, RefreshCw } from "lucide-react";
import TaskFilters from "./components/TaskFilters.jsx";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";
import { createTask, deleteTask, fetchTasks, updateTask } from "./services/tasks.js";

const defaultFilters = {
  status: "all",
  priority: "all",
  sortBy: "createdAt",
  order: "desc",
  search: ""
};

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState(defaultFilters);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const stats = useMemo(() => {
    return {
      total: tasks.length,
      active: tasks.filter((task) => task.status !== "completed").length,
      completed: tasks.filter((task) => task.status === "completed").length
    };
  }, [tasks]);

  async function loadTasks(nextFilters = filters) {
    try {
      setLoading(true);
      setError("");
      const data = await fetchTasks(nextFilters);
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      loadTasks(filters);
    }, 250);

    return () => clearTimeout(timer);
  }, [filters]);

  async function handleSubmit(task) {
    try {
      setSubmitting(true);
      setError("");

      if (editingTask) {
        await updateTask(editingTask._id, task);
        setEditingTask(null);
      } else {
        await createTask(task);
      }

      await loadTasks();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm("Delete this task?");
    if (!confirmed) return;

    try {
      setError("");
      await deleteTask(id);
      setTasks((current) => current.filter((task) => task._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="app-shell">
      <section className="workspace">
        <header className="app-header">
          <div>
            <span className="eyebrow">
              <ClipboardList size={18} />
              MERN Task Tracker
            </span>
            <h1>Manage tasks without losing momentum.</h1>
          </div>
          <button className="secondary-button" onClick={() => loadTasks()} title="Refresh tasks">
            <RefreshCw size={18} />
            Refresh
          </button>
        </header>

        <div className="stats-grid">
          <div>
            <span>Total</span>
            <strong>{stats.total}</strong>
          </div>
          <div>
            <span>Active</span>
            <strong>{stats.active}</strong>
          </div>
          <div>
            <span>Completed</span>
            <strong>{stats.completed}</strong>
          </div>
        </div>

        {error && <div className="error-banner">{error}</div>}

        <TaskFilters filters={filters} onChange={setFilters} />
        <TaskList tasks={tasks} loading={loading} onEdit={setEditingTask} onDelete={handleDelete} />
      </section>

      <aside className="side-panel">
        <TaskForm editingTask={editingTask} onCancel={() => setEditingTask(null)} onSubmit={handleSubmit} submitting={submitting} />
      </aside>
    </main>
  );
}
