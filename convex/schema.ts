import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

export default defineSchema({
  ...authTables,
  leads: defineTable({
    firstName: v.string(),
    lastName: v.string(),
    phone: v.string(),
    email: v.string(),
    address: v.optional(v.string()),
    serviceType: v.optional(v.string()),
    message: v.optional(v.string()),
    source: v.optional(v.string()),
    createdAt: v.number(),
  }),
});
