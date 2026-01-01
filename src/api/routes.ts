import { Router } from "express";
import { listBooks, findBook } from "./books";

export const routes = Router();

routes.get("/books", async (_req, res) => {
  res.json(await listBooks());
});

routes.get("/books/:id", async (req, res) => {
  const book = await findBook(req.params.id);
  if (!book) {
    res.status(404).json({ error: "no such book" });
    return;
  }
  res.json(book);
});
