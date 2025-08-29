const express = require("express");
const app = express();
app.use(express.json());

let todos = []; // in-memory storage

// GET all items
app.get("/todos", (req, res) => {
  res.json(todos);
});

// POST new item
app.post("/todos", (req, res) => {
  const todo = { id: todos.length + 1, task: req.body.task };
  todos.push(todo);
  res.status(201).json(todo);
});

// PUT update item
app.put("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);
  if (!todo) return res.status(404).send("Todo not found");
  todo.task = req.body.task;
  res.json(todo);
});

// DELETE item
app.delete("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  todos = todos.filter(t => t.id !== id);
  res.status(204).send();
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
