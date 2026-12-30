import request from "supertest";
import { describe, it, expect, beforeEach, afterAll } from "vitest";
import app from "../src/app";
import { prisma } from "../src/db";

const validUser = { email: "user@example.com", password: "Passw0rdOK" };

beforeEach(async () => {
  await prisma.user.deleteMany();
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe("POST /api/auth/register", () => {
  it("creates a user and returns 201 (TC-REG-01)", async () => {
    const res = await request(app).post("/api/auth/register").send(validUser);
    expect(res.status).toBe(201);
    expect(res.body.email).toBe("user@example.com");
    expect(await prisma.user.count()).toBe(1);
  });

  it("returns 400 with field errors for invalid input (TC-REG-02)", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({ email: "not-an-email", password: "Passw0rdOK" });
    expect(res.status).toBe(400);
    expect(res.body.errors.email).toBeDefined();
    expect(await prisma.user.count()).toBe(0);
  });

  it("returns 409 when the email is already registered (TC-REG-08)", async () => {
    await request(app).post("/api/auth/register").send(validUser);
    const res = await request(app).post("/api/auth/register").send(validUser);
    expect(res.status).toBe(409);
    expect(await prisma.user.count()).toBe(1);
  });

  it("treats emails case-insensitively (TC-REG-09)", async () => {
    await request(app)
      .post("/api/auth/register")
      .send({ email: "a@example.com", password: "Passw0rdOK" });
    const res = await request(app)
      .post("/api/auth/register")
      .send({ email: "A@Example.com", password: "Passw0rdOK" });
    expect(res.status).toBe(409);
  });

  it("stores a bcrypt hash instead of the plain password (TC-REG-10)", async () => {
    await request(app).post("/api/auth/register").send(validUser);
    const user = await prisma.user.findUnique({
      where: { email: validUser.email },
    });
    expect(user).not.toBeNull();
    expect(user!.passwordHash).not.toBe(validUser.password);
    expect(user!.passwordHash.startsWith("$2")).toBe(true);
  });

  it("never returns the password or the hash (TC-REG-11)", async () => {
    const res = await request(app).post("/api/auth/register").send(validUser);
    expect(res.status).toBe(201);
    expect(res.body).not.toHaveProperty("password");
    expect(res.body).not.toHaveProperty("passwordHash");
    expect(JSON.stringify(res.body)).not.toContain(validUser.password);
  });
});
