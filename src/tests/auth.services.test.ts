import { describe, it, expect, vi, beforeEach } from "vitest";
import { registerNewUser, loginUser } from "../services/auth.services";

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

// Import mocked modules
import { verified } from "../utils/bcrypt.handle";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("registerNewUser", () => {
  it("creates a new user successfully", async () => {
    mockFindOne.mockResolvedValue(null);
    mockCreate.mockResolvedValue({
      username: "testuser",
      email: "test@example.com",
      password: "hashed-password",
    });

    const result = await registerNewUser({
      username: "testuser",
      email: "test@example.com",
      password: "password123",
      fullname: "Test User",
      birth_date: new Date("2000-01-01"),
    } as any);

    expect(mockFindOne).toHaveBeenCalledWith({ username: "testuser" });
    expect(mockCreate).toHaveBeenCalled();
    expect(result).toEqual(
      expect.objectContaining({ username: "testuser" })
    );
  });

  it("returns ALREADY_USER if user exists", async () => {
    mockFindOne.mockResolvedValue({ username: "existinguser" });

    const result = await registerNewUser({
      username: "existinguser",
      email: "test@example.com",
      password: "password123",
      fullname: "Test User",
      birth_date: new Date("2000-01-01"),
    } as any);

    expect(result).toBe("ALREADY_USER");
    expect(mockCreate).not.toHaveBeenCalled();
  });
});

describe("loginUser", () => {
  it("returns token and user on successful login", async () => {
    const mockUser = {
      username: "testuser",
      password: "hashed-password",
      email: "test@example.com",
    };
    mockFindOne.mockResolvedValue(mockUser);
    (verified as any).mockResolvedValue(true);

    const result = await loginUser({
      username: "testuser",
      password: "password123",
    });

    expect(result).toEqual({
      token: "mock-jwt-token",
      user: { username: "testuser", email: "test@example.com" },
    });
  });

  it("returns NOT_FOUND_USER if user does not exist", async () => {
    mockFindOne.mockResolvedValue(null);

    const result = await loginUser({
      username: "nonexistent",
      password: "password123",
    });

    expect(result).toBe("NOT_FOUND_USER");
  });

  it("returns PASSWORD_INCORRECT if password is wrong", async () => {
    const mockUser = {
      username: "testuser",
      password: "hashed-password",
    };
    mockFindOne.mockResolvedValue(mockUser);
    (verified as any).mockResolvedValue(false);

    const result = await loginUser({
      username: "testuser",
      password: "wrongpassword",
    });

    expect(result).toBe("PASSWORD_INCORRECT");
  });
});
