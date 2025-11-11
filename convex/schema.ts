import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  blogTemplates: defineTable({
    title: v.string(),
    niche: v.string(),
    seoDifficulty: v.union(v.literal("Easy"), v.literal("Medium"), v.literal("Hard")),
    listTier: v.union(v.literal("Interesting"), v.literal("Must see"), v.literal("Solid Gem")),
    wordsInDescription: v.number(),
    estimatedWritingTime: v.string(),
    engagementLevel: v.union(v.literal("Low"), v.literal("Medium"), v.literal("High")),
    postType: v.union(v.literal("Listicle"), v.literal("How-To Guide"), v.literal("Review"), v.literal("Guest Post")),
    layout: v.string(),
    outline: v.array(v.string()),
    potentialAudience: v.string(),
    style: v.string(),
  })
    .index("by_niche", ["niche"])
    .index("by_seo_difficulty", ["seoDifficulty"])
    .index("by_list_tier", ["listTier"])
    .index("by_post_type", ["postType"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
