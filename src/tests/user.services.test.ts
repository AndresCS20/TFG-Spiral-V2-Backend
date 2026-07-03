import { describe, it, expect, vi, beforeEach } from "vitest";
import { getOneUserSvc } from "../services/user.services";

// vi.hoisted() ensures these are available when the hoisted vi.mock factory runs
const { mockFindOne } = vi.hoisted(() => ({
  mockFindOne: vi.fn(),
}));

// Mock UserModel
vi.mock("../models/user.model", () => ({
  default: {
    findOne: mockFindOne,
  },
}));

// Mock bcrypt (transitive dependency of user.services)
vi.mock("../utils/bcrypt.handle", () => ({
  encrypt: vi.fn(),
}));

beforeEach(() => {
  vi.clearAllMocks();
});

/**
 * Builds a mock chain for:
 *   UserModel.findOne().select().populate().populate().populate()
 * The real Mongoose query returns a chainable object, so we replicate that.
 */
function createMockChain(finalValue: any) {
  const populate3 = vi.fn().mockResolvedValue(finalValue);
  const populate2 = vi.fn().mockReturnValue({ populate: populate3 });
  const populate1 = vi.fn().mockReturnValue({ populate: populate2 });
  const select = vi.fn().mockReturnValue({ populate: populate1 });
  mockFindOne.mockReturnValue({ select });
  return { select, populate1, populate2, populate3 };
}

describe("getOneUserSvc", () => {
  it("returns user when found", async () => {
    const mockUser = {
      username: "testuser",
      email: "test@example.com",
      fullname: "Test User",
    };

    createMockChain(mockUser);

    const result = await getOneUserSvc("testuser");

    expect(mockFindOne).toHaveBeenCalledWith({ username: "testuser" });
    expect(result).toEqual(mockUser);
  });

  it("returns null when user is not found", async () => {
    createMockChain(null);

    const result = await getOneUserSvc("nonexistent");

    expect(mockFindOne).toHaveBeenCalledWith({ username: "nonexistent" });
    expect(result).toBeNull();
  });
});
