import express from "express";
import {
  AddTodo,
  GetTodos,
  UpdateTodo,
  DeleteTodo,
} from "../controllers/todoController.js";

const router = express.Router();

router.post("/", AddTodo);
router.get("/", GetTodos);
router.put("/:id", UpdateTodo);
router.delete("/:id", DeleteTodo);

export default router;
