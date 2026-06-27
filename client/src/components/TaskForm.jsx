import { Save, X } from "lucide-react";

const emptyTask = {
  title: "",
  description: "",
  status: "pending",
  priority: "medium",
  dueDate: ""
};

export default function TaskForm({ editingTask, onCancel, onSubmit, submitting }) {
  const initial = editingTask
    ? {
        title: editingTask.title || "",
        description: editingTask.description || "",
        status: editingTask.status || "pending",
        priority: editingTask.priority || "medium",
        dueDate: editingTask.dueDate ? editingTask.dueDate.slice(0, 10) : ""
      }
    : emptyTask;

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const task = Object.fromEntries(formData.entries());
    task.dueDate = task.dueDate || null;
    onSubmit(task);
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <h2>{editingTask ? "Edit task" : "New task"}</h2>
        {editingTask && (
          <button className="icon-button" type="button" onClick={onCancel} aria-label="Cancel edit" title="Cancel edit">
            <X size={18} />
          </button>
        )}
      </div>

      <label>
        Title
        <input name="title" defaultValue={initial.title} minLength="3" maxLength="100" required placeholder="Prepare project demo" />
      </label>

      <label>
        Description
        <textarea name="description" defaultValue={initial.description} maxLength="500" rows="4" placeholder="Add useful details..." />
      </label>

      <div className="form-grid">
        <label>
          Status
          <select name="status" defaultValue={initial.status}>
            <option value="pending">Pending</option>
            <option value="in-progress">In progress</option>
            <option value="completed">Completed</option>
          </select>
        </label>

        <label>
          Priority
          <select name="priority" defaultValue={initial.priority}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
      </div>

      <label>
        Due date
        <input name="dueDate" type="date" defaultValue={initial.dueDate} />
      </label>

      <button className="primary-button" type="submit" disabled={submitting}>
        <Save size={18} />
        {submitting ? "Saving..." : editingTask ? "Save changes" : "Create task"}
      </button>
    </form>
  );
}
