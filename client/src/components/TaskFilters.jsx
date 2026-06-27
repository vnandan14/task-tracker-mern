import { ArrowDownAZ, Search } from "lucide-react";

export default function TaskFilters({ filters, onChange }) {
  function updateFilter(key, value) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className="filters">
      <label className="search-field">
        <Search size={18} />
        <input value={filters.search} onChange={(event) => updateFilter("search", event.target.value)} placeholder="Search tasks" />
      </label>

      <label>
        Status
        <select value={filters.status} onChange={(event) => updateFilter("status", event.target.value)}>
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In progress</option>
          <option value="completed">Completed</option>
        </select>
      </label>

      <label>
        Priority
        <select value={filters.priority} onChange={(event) => updateFilter("priority", event.target.value)}>
          <option value="all">All</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </label>

      <label>
        <span className="label-with-icon">
          <ArrowDownAZ size={16} />
          Sort
        </span>
        <select value={filters.sortBy} onChange={(event) => updateFilter("sortBy", event.target.value)}>
          <option value="createdAt">Created date</option>
          <option value="dueDate">Due date</option>
          <option value="priority">Priority</option>
          <option value="title">Title</option>
        </select>
      </label>

      <label>
        Order
        <select value={filters.order} onChange={(event) => updateFilter("order", event.target.value)}>
          <option value="desc">Descending</option>
          <option value="asc">Ascending</option>
        </select>
      </label>
    </div>
  );
}
