import express from "express";
import {
  login,
  signup,
  generateDocument,
  uploadDocument,
  initSignSession,
} from "../controllers/auth.controller";
import { validationMiddleware } from "../middleware/validation.middleware";
import { LoginDto, SignUpDto } from "../controllers/Dto/auth.dto";

const router = express.Router();

router.post("/auth/signup", validationMiddleware(SignUpDto), signup);
router.post("/auth/login", validationMiddleware(LoginDto), login);
router.post("/ai/generate-document", generateDocument);
router.post("/docsign/upload-doc", uploadDocument);
router.post("/docsign/session/init", initSignSession);

export default router;
