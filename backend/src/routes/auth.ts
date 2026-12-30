import { Router } from "express";
import bcrypt from "bcrypt";
import { registerSchema } from "../validation/auth";
import { prisma } from "../db";

const router = Router();

router.post("/register", async (req, res) => {
  const parsed = registerSchema.safeParse(req.body ?? {});

  if (!parsed.success) {
    const errors: Record<string, string[]> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "body");
      (errors[field] ??= []).push(issue.message);
    }
    return res.status(400).json({ errors });
  }

  const { email, password } = parsed.data;
  const passwordHash = await bcrypt.hash(password, 12);

  try {
    const user = await prisma.user.create({ data: { email, passwordHash } });
    return res.status(201).json({ id: user.id, email: user.email });
  } catch (error) {
    // P2002 = unique constraint violation: this email already exists
    if ((error as { code?: string }).code === "P2002") {
      return res.status(409).json({ message: "This email is already registered" });
    }
    throw error;
  }
});

export default router;