const Todo = require("../model/todo");

class TodoRepository {
  async getAll() {
    return await Todo.find();
  }

  async getById(id) {
    return await Todo.findById(id);
  }

  async create(todoData) {
    const todo = new Todo(todoData);
    return await todo.save();
  }

  async update(id, todoData) {
    return await Todo.findByIdAndUpdate(id, todoData, { new: true });
  }

  async delete(id) {
    return await Todo.findByIdAndDelete(id);
  }
}

module.exports = new TodoRepository();