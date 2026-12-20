import { Router } from "express";
import { createNoteController, getNoteController } from "../controller/notes.controller.js";
import { asyncHandle } from "../utils/error.utils.js";

const router = Router();

/**
 * POST /api/notes
 * req.body: { title: string, content: string }
 */
router.post('/', asyncHandle(createNoteController));

/**
 * GET /api/notes/:id
 * Retrieve all notes or a specific note by ID
 */
router.get('/:id?', asyncHandle(getNoteController));

export default router;
