import express from "express";
import { body } from "express-validator";
import {
  addMenuItem,
  updateMenuItem,
  deleteMenuItem,
  getMenu,
} from "../controllers/menuController.js";

const router = express.Router();

// Get all menu items
router.get("/", getMenu);

// Delete menu item
router.delete("/:id", deleteMenuItem);

// Add menu item
router.post(
  "/add",
  [
    body("name").notEmpty().withMessage("Name is required!"),
    body("price").notEmpty().withMessage("Price is required!"),
    body("price")
      .isFloat({ gt: 0 })
      .withMessage("Price needs to be greater than 0!"),
  ],
  addMenuItem
);

// Update menu item
router.put(
  "/:id",
  [
    body("name").optional().notEmpty(),
    body("price").optional().isFloat({ gt: 0 }),
  ],
  updateMenuItem
);

export default router;