import { Router } from "express";

import { sendContact } from "../controllers/contact.controller.js";

import { limitContact } from "../middlewares/ratelimit.js";

const router = Router();

router.post("/", limitContact, sendContact);

export default router;