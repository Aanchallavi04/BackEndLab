const express = require("express");

const connectDB = require("./config/db");
const TodoRepository = require("./repository/todoRepository");

const app = express();
app.use(express.json());

app.listen(3000, async () => {
  console.log("🚀 Server is running on port 3000");

  // Connect DB
  await connectDB();
  console.log("✅ MongoDB is connected");

  // --- DEMO: Using repository functions ---

  // 1. CREATE a new todo
  const createdTodo = await TodoRepository.create({
    title: "Learn Repository Pattern",
    completed: false,
  })
  console.log("📌 Created Todo:", createdTodo);

  // 2. GET ALL todos
  const allTodos = await TodoRepository.getAll();
  console.log("📋 All Todos:", allTodos);

  // 3. GET BY ID
  const todoById = await TodoRepository.getById("68ba71003c06f3c0ad6823db");
  console.log("🔍 Found Todo by ID:", todoById);

  // 4. UPDATE a todo
  const updatedTodo = await TodoRepository.update("68ba71003c06f3c0ad6823db", {
    completed: true,
  });
  console.log("✏ Updated Todo:", updatedTodo);

  // 5. DELETE a todo
  const deletedTodo = await TodoRepository.delete("68ba71003c06f3c0ad6823db");
  console.log("❌ Deleted Todo:", deletedTodo);
});