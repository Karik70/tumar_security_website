import { describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the database and notification functions
vi.mock("./db", () => ({
  createContactRequest: vi.fn().mockResolvedValue({
    id: 1,
    name: "Test User",
    phone: "+77001234567",
    email: "test@example.com",
    objectType: "office",
    comment: "Test comment",
    status: "new",
    createdAt: new Date(),
    updatedAt: new Date(),
  }),
}));

vi.mock("./_core/notification", () => ({
  notifyOwner: vi.fn().mockResolvedValue(true),
}));

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

describe("contact.submit", () => {
  it("successfully submits a contact form with all fields", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.submit({
      name: "Test User",
      phone: "+77001234567",
      email: "test@example.com",
      objectType: "office",
      comment: "Test comment",
    });

    expect(result).toEqual({
      success: true,
      message: "Заявка успешно отправлена",
    });
  });

  it("successfully submits a contact form with required fields only", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.submit({
      name: "Test User",
      phone: "+77001234567",
      email: "test@example.com",
    });

    expect(result).toEqual({
      success: true,
      message: "Заявка успешно отправлена",
    });
  });

  it("rejects submission with invalid email", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.contact.submit({
        name: "Test User",
        phone: "+77001234567",
        email: "invalid-email",
      })
    ).rejects.toThrow();
  });

  it("rejects submission with empty name", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.contact.submit({
        name: "",
        phone: "+77001234567",
        email: "test@example.com",
      })
    ).rejects.toThrow();
  });

  it("rejects submission with empty phone", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.contact.submit({
        name: "Test User",
        phone: "",
        email: "test@example.com",
      })
    ).rejects.toThrow();
  });
});
