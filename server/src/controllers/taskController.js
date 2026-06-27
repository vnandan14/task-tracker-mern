import { Task } from "../models/Task.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const priorityWeight = { low: 1, medium: 2, high: 3 };
const validSortFields = ["createdAt", "dueDate", "priority", "title"];

export const getTasks = asyncHandler(async (req, res) => {
  const { status, priority, sortBy = "createdAt", order = "desc", search = "" } = req.query;
  const query = {};

  if (status && status !== "all") query.status = status;
  if (priority && priority !== "all") query.priority = priority;
  if (search.trim()) {
    query.$or = [
      { title: { $regex: search.trim(), $options: "i" } },
      { description: { $regex: search.trim(), $options: "i" } }
    ];
  }

  const sortField = validSortFields.includes(sortBy) ? sortBy : "createdAt";
  const sortDirection = order === "asc" ? 1 : -1;

  let tasks = await Task.find(query).sort(sortField === "priority" ? { createdAt: -1 } : { [sortField]: sortDirection });

  if (sortField === "priority") {
    tasks = tasks.sort((a, b) => {
      const diff = priorityWeight[a.priority] - priorityWeight[b.priority];
      return sortDirection === 1 ? diff : -diff;
    });
  }

  res.json(tasks);
});

export const createTask = asyncHandler(async (req, res) => {
  const task = await Task.create(req.body);
  res.status(201).json(task);
});

export const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  res.json(task);
});

export const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  res.json({ message: "Task deleted" });
});
