import { CalendarDays, CheckCircle2, Clock, Edit3, Trash2 } from "lucide-react";

const statusLabels = {
  pending: "Pending",
  "in-progress": "In progress",
  completed: "Completed"
};

function formatDate(date) {
  if (!date) return "No due date";
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(date));
}

function statusIcon(status) {
  if (status === "completed") return <CheckCircle2 size={16} />;
  if (status === "in-progress") return <Clock size={16} />;
  return <CalendarDays size={16} />;
}

export default function TaskList({ tasks, loading, onEdit, onDelete }) {
  if (loading) {
    return <div className="state-panel">Loading tasks...</div>;
  }

  if (!tasks.length) {
    return <div className="state-panel">No tasks found.</div>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <article className="task-card" key={task._id}>
          <div className="task-topline">
            <span className={`status-pill ${task.status}`}>
              {statusIcon(task.status)}
              {statusLabels[task.status]}
            </span>
            <span className={`priority-pill ${task.priority}`}>{task.priority}</span>
          </div>

          <h3>{task.title}</h3>
          {task.description && <p>{task.description}</p>}

          <div className="task-footer">
            <span>
              <CalendarDays size={16} />
              {formatDate(task.dueDate)}
            </span>
            <div className="task-actions">
              <button className="icon-button" onClick={() => onEdit(task)} aria-label={`Edit ${task.title}`} title="Edit task">
                <Edit3 size={17} />
              </button>
              <button className="icon-button danger" onClick={() => onDelete(task._id)} aria-label={`Delete ${task.title}`} title="Delete task">
                <Trash2 size={17} />
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
