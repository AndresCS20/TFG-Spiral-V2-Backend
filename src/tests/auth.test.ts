import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import app from "../app";

// vi.hoisted() ensures these are available when the hoisted vi.mock factory runs
const { mockFindOne, mockCreate } = vi.hoisted(() => ({
  mockFindOne: vi.fn(),
  mockCreate: vi.fn(),
}));

// Mock UserModel
vi.mock("../models/user.model", () => ({
  default: {
    findOne: mockFindOne,
    create: mockCreate,
  },
}));

// Mock bcrypt utilities
vi.mock("../utils/bcrypt.handle", () => ({
  encrypt: vi.fn().mockResolvedValue("hashed-password"),
  verified: vi.fn(),
}));

// Mock JWT utilities
vi.mock("../utils/jwt.handle", () => ({
  generateToken: vi.fn().mockReturnValue("mock-jwt-token"),
}));

import { verified } from "../utils/bcrypt.handle";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("Auth API", () => {
  // ── Register ──────────────────────────────────────────────

  describe("POST /api/auth/register", () => {
    it("registers a new user successfully", async () => {
      mockFindOne.mockResolvedValue(null);
      mockCreate.mockResolvedValue({
        username: "newuser",
        email: "new@example.com",
        fullname: "New User",
      });

      const res = await request(app).post("/api/auth/register").send({
        username: "newuser",
        email: "new@example.com",
        password: "password123",
        fullname: "New User",
        birth_date: "2000-01-01",
      });

      expect(res.status).toBe(200);
      expect(res.body).toEqual(
        expect.objectContaining({ username: "newuser" })
      );
    });

    it("returns ALREADY_USER for duplicate registration", async () => {
      mockFindOne.mockResolvedValue({ username: "existinguser" });

      const res = await request(app).post("/api/auth/register").send({
        username: "existinguser",
        email: "existing@example.com",
        password: "password123",
        fullname: "Existing User",
        birth_date: "2000-01-01",
      });

      expect(res.status).toBe(200);
      expect(res.text).toContain("ALREADY_USER");
    });
  });

  // ── Login ─────────────────────────────────────────────────

  describe("POST /api/auth/login", () => {
    it("logs in successfully with correct credentials", async () => {
      const mockUser = {
        _id: "507f1f77bcf86cd799439011",
        username: "testuser",
        password: "hashed-password",
        email: "test@example.com",
        fullname: "Test User",
        profile_picture: "pic.jpg",
        banner_picture: "banner.jpg",
      };

      mockFindOne.mockResolvedValue(mockUser);
      (verified as any).mockResolvedValue(true);

      const res = await request(app).post("/api/auth/login").send({
        username: "testuser",
        password: "password123",
      });

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("accessToken", "mock-jwt-token");
      expect(res.body).toHaveProperty("username", "testuser");
    });

    it("returns 403 for incorrect password", async () => {
      const mockUser = {
        username: "testuser",
        password: "hashed-password",
      };

      mockFindOne.mockResolvedValue(mockUser);
      (verified as any).mockResolvedValue(false);

      const res = await request(app).post("/api/auth/login").send({
        username: "testuser",
        password: "wrongpassword",
      });

      expect(res.status).toBe(403);
      expect(res.body).toHaveProperty("message", "PASSWORD_INCORRECT");
    });

    it("returns 404 for non-existent user", async () => {
      mockFindOne.mockResolvedValue(null);

      const res = await request(app).post("/api/auth/login").send({
        username: "nonexistent",
        password: "password123",
      });

      expect(res.status).toBe(404);
      expect(res.body).toHaveProperty("message", "NOT_FOUND_USER");
    });
  });
});
