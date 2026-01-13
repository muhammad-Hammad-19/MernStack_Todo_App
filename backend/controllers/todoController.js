import { Todos } from "../module/todo.js";

export const AddTodo = async (req, res, next) => {
  const { title } = req.body;
  try {
    const todo = await Todos.create({
      title: title,
    });
    res.status(201).json(todo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
// Get All Todos

export const GetTodos = async (req, res, next) => {
  try {
    const todos = await Todos.find();
    res.status(200).json({
      success: true,
      count: todos.length,
      todos,
    });
  } catch (error) {
    next(error); // error middleware ke liye
  }
};
// Get Single Todo

export const UpdateTodo = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { text } = req.body;
    const updateTodo = await Todos.findByIdAndUpdate(id, {
      title: text,
      new: true,
    });

    if (updateTodo) {
      return res.status(200).json({
        success: true,
        message: "Todo update successfully",
        data: updateTodo,
      });
    }
  } catch (error) {
    res.status(404).json({
      success: false,
      message: "Todo not found" + error,
    });
  }
};
// Delete Todo
export const DeleteTodo = async (req, res, next) => {
  try {
    const { id } = await req.params;
    const deletedTodo = await Todos.findByIdAndDelete(id);

    if (deletedTodo) {
      return res.status(200).json({
        success: true,
        message: "Todo deleted successfully",
        data: deletedTodo,
      });
    } else {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }
  } catch (error) {
    console.log("error", error);
    next();
  }
};
