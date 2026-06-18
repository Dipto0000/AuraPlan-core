import { Router } from "express";
import type { Request, Response, NextFunction } from "express";
import { TodoService } from "../services/todo.service.js";
import { TodoRepository } from "../repositories/todo.repository.js";
import { AppError } from "../errors.js";
import type { CreateTodoDTO, UpdateTodoDTO } from "../types/todo.js";

const router = Router();

const repository = new TodoRepository();
const service = new TodoService(repository);

router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const dto: CreateTodoDTO = req.body;
    const todo = await service.create(dto);
    res.status(201).json(todo);
  } catch (err) {
    next(err);
  }
});

router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const result = await service.findAll(page, limit);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) {
      throw new AppError(400, "Invalid todo ID");
    }

    const todo = await service.findById(id);
    res.json(todo);
  } catch (err) {
    next(err);
  }
});

router.put("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) {
      throw new AppError(400, "Invalid todo ID");
    }

    const dto: UpdateTodoDTO = req.body;
    const todo = await service.update(id, dto);
    res.json(todo);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) {
      throw new AppError(400, "Invalid todo ID");
    }

    await service.delete(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
