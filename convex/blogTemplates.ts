import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getAllTemplates = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("blogTemplates").collect();
  },
});

export const getFilteredTemplates = query({
  args: {
    niche: v.optional(v.string()),
    seoDifficulty: v.optional(v.union(v.literal("Easy"), v.literal("Medium"), v.literal("Hard"))),
    listTier: v.optional(v.union(v.literal("Interesting"), v.literal("Must see"), v.literal("Solid Gem"))),
    postType: v.optional(v.union(v.literal("Listicle"), v.literal("How-To Guide"), v.literal("Review"), v.literal("Guest Post"))),
  },
  handler: async (ctx, args) => {
    // For simplicity, we'll get all templates and filter in memory
    const allTemplates = await ctx.db.query("blogTemplates").collect();
    
    return allTemplates.filter((template) => {
      return (
        (!args.niche || template.niche === args.niche) &&
        (!args.seoDifficulty || template.seoDifficulty === args.seoDifficulty) &&
        (!args.listTier || template.listTier === args.listTier) &&
        (!args.postType || template.postType === args.postType)
      );
    });
  },
});

export const getTemplateById = query({
  args: { id: v.id("blogTemplates") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

// Mutation to seed initial data
export const seedTemplates = mutation({
  args: {},
  handler: async (ctx) => {
    const templates = [
      {
        title: "10 Essential Tools Every Digital Marketer Needs",
        niche: "Digital Marketing",
        seoDifficulty: "Medium" as const,
        listTier: "Must see" as const,
        wordsInDescription: 1500,
        estimatedWritingTime: "3-4 hours",
        engagementLevel: "High" as const,
        postType: "Listicle" as const,
        layout: "Numbered list with tool descriptions, pros/cons, and pricing",
        outline: [
          "Introduction to digital marketing tools",
          "Tool 1: Analytics platform",
          "Tool 2: Email marketing software",
          "Tool 3: Social media scheduler",
          "Tool 4: SEO research tool",
          "Tool 5: Content management system",
          "Tool 6: Design software",
          "Tool 7: Project management tool",
          "Tool 8: Customer relationship management",
          "Tool 9: Landing page builder",
          "Tool 10: Automation platform",
          "Conclusion and recommendations"
        ],
        potentialAudience: "Marketing professionals, small business owners, entrepreneurs",
        style: "Professional, informative, with actionable insights"
      },
      {
        title: "How to Start a Successful Food Blog in 2024",
        niche: "Food & Cooking",
        seoDifficulty: "Easy" as const,
        listTier: "Solid Gem" as const,
        wordsInDescription: 2000,
        estimatedWritingTime: "4-5 hours",
        engagementLevel: "High" as const,
        postType: "How-To Guide" as const,
        layout: "Step-by-step guide with screenshots and examples",
        outline: [
          "Why start a food blog?",
          "Choosing your niche and audience",
          "Setting up your blog platform",
          "Essential plugins and tools",
          "Creating compelling content",
          "Photography tips for food",
          "Building an email list",
          "Monetization strategies",
          "SEO for food blogs",
          "Growing your social media presence"
        ],
        potentialAudience: "Aspiring food bloggers, cooking enthusiasts, content creators",
        style: "Friendly, encouraging, with practical examples"
      },
      {
        title: "iPhone 15 Pro Max vs Samsung Galaxy S24 Ultra: Complete Review",
        niche: "Technology",
        seoDifficulty: "Hard" as const,
        listTier: "Must see" as const,
        wordsInDescription: 2500,
        estimatedWritingTime: "5-6 hours",
        engagementLevel: "High" as const,
        postType: "Review" as const,
        layout: "Detailed comparison with specs table, pros/cons, and verdict",
        outline: [
          "Introduction and overview",
          "Design and build quality",
          "Display comparison",
          "Camera performance",
          "Battery life and charging",
          "Performance benchmarks",
          "Software experience",
          "Price and value proposition",
          "Final verdict and recommendations"
        ],
        potentialAudience: "Tech enthusiasts, smartphone buyers, gadget reviewers",
        style: "Objective, detailed, with technical insights"
      },
      {
        title: "5 Mindfulness Practices That Changed My Life",
        niche: "Health & Wellness",
        seoDifficulty: "Easy" as const,
        listTier: "Interesting" as const,
        wordsInDescription: 1200,
        estimatedWritingTime: "2-3 hours",
        engagementLevel: "Medium" as const,
        postType: "Listicle" as const,
        layout: "Personal story format with practical tips",
        outline: [
          "My journey to mindfulness",
          "Practice 1: Morning meditation",
          "Practice 2: Mindful eating",
          "Practice 3: Gratitude journaling",
          "Practice 4: Walking meditation",
          "Practice 5: Digital detox",
          "How to get started",
          "Conclusion and encouragement"
        ],
        potentialAudience: "Wellness seekers, stressed professionals, mindfulness beginners",
        style: "Personal, inspiring, with actionable advice"
      },
      {
        title: "The Ultimate Guide to Sustainable Fashion",
        niche: "Fashion & Lifestyle",
        seoDifficulty: "Medium" as const,
        listTier: "Solid Gem" as const,
        wordsInDescription: 1800,
        estimatedWritingTime: "4 hours",
        engagementLevel: "Medium" as const,
        postType: "How-To Guide" as const,
        layout: "Comprehensive guide with brand recommendations and tips",
        outline: [
          "What is sustainable fashion?",
          "Why it matters",
          "How to build a sustainable wardrobe",
          "Best sustainable fashion brands",
          "Caring for your clothes",
          "Upcycling and DIY tips",
          "Shopping secondhand",
          "Making conscious choices"
        ],
        potentialAudience: "Fashion-conscious consumers, environmental advocates, millennials",
        style: "Informative, trendy, environmentally conscious"
      },
      {
        title: "Why Remote Work is the Future of Business",
        niche: "Business & Career",
        seoDifficulty: "Medium" as const,
        listTier: "Must see" as const,
        wordsInDescription: 1600,
        estimatedWritingTime: "3-4 hours",
        engagementLevel: "High" as const,
        postType: "Guest Post" as const,
        layout: "Thought leadership piece with statistics and case studies",
        outline: [
          "The remote work revolution",
          "Benefits for employees",
          "Benefits for employers",
          "Challenges and solutions",
          "Tools for remote collaboration",
          "Case studies of successful companies",
          "Future predictions",
          "How to transition to remote work"
        ],
        potentialAudience: "Business leaders, HR professionals, remote workers",
        style: "Professional, data-driven, forward-thinking"
      },
      {
        title: "7 Budget Travel Hacks for Exploring Europe",
        niche: "Travel",
        seoDifficulty: "Easy" as const,
        listTier: "Solid Gem" as const,
        wordsInDescription: 1400,
        estimatedWritingTime: "3 hours",
        engagementLevel: "High" as const,
        postType: "Listicle" as const,
        layout: "Practical tips with cost breakdowns and examples",
        outline: [
          "Introduction to budget travel",
          "Hack 1: Off-season travel",
          "Hack 2: Alternative accommodations",
          "Hack 3: Budget airlines and trains",
          "Hack 4: Free activities and attractions",
          "Hack 5: Local food experiences",
          "Hack 6: City passes and discounts",
          "Hack 7: Travel rewards and points",
          "Sample budget itinerary"
        ],
        potentialAudience: "Budget travelers, students, young professionals",
        style: "Practical, enthusiastic, with money-saving tips"
      },
      {
        title: "How to Create a Home Office That Boosts Productivity",
        niche: "Home & Garden",
        seoDifficulty: "Easy" as const,
        listTier: "Interesting" as const,
        wordsInDescription: 1300,
        estimatedWritingTime: "2-3 hours",
        engagementLevel: "Medium" as const,
        postType: "How-To Guide" as const,
        layout: "Room-by-room guide with product recommendations",
        outline: [
          "The importance of a dedicated workspace",
          "Choosing the right location",
          "Essential furniture and equipment",
          "Lighting considerations",
          "Organization and storage solutions",
          "Creating a productive atmosphere",
          "Budget-friendly options",
          "Maintenance and updates"
        ],
        potentialAudience: "Remote workers, freelancers, home office enthusiasts",
        style: "Practical, organized, with visual inspiration"
      },
      {
        title: "Cryptocurrency Investment Strategies for Beginners",
        niche: "Finance & Investment",
        seoDifficulty: "Hard" as const,
        listTier: "Must see" as const,
        wordsInDescription: 2200,
        estimatedWritingTime: "5 hours",
        engagementLevel: "High" as const,
        postType: "How-To Guide" as const,
        layout: "Educational guide with risk warnings and examples",
        outline: [
          "Understanding cryptocurrency basics",
          "Different types of cryptocurrencies",
          "Risk assessment and management",
          "Dollar-cost averaging strategy",
          "HODLing vs trading",
          "Choosing a reliable exchange",
          "Wallet security best practices",
          "Tax implications",
          "Common mistakes to avoid"
        ],
        potentialAudience: "Investment beginners, crypto curious individuals, financial advisors",
        style: "Educational, cautious, with clear explanations"
      },
      {
        title: "The Best Fitness Apps for Home Workouts",
        niche: "Health & Fitness",
        seoDifficulty: "Medium" as const,
        listTier: "Solid Gem" as const,
        wordsInDescription: 1700,
        estimatedWritingTime: "3-4 hours",
        engagementLevel: "Medium" as const,
        postType: "Review" as const,
        layout: "App-by-app review with ratings and comparisons",
        outline: [
          "Why home workouts are popular",
          "Criteria for evaluating fitness apps",
          "App 1: Strength training focus",
          "App 2: Yoga and flexibility",
          "App 3: HIIT workouts",
          "App 4: Running and cardio",
          "App 5: Nutrition tracking",
          "Comparison table",
          "Final recommendations"
        ],
        potentialAudience: "Fitness enthusiasts, busy professionals, home workout beginners",
        style: "Informative, motivational, with honest reviews"
      }
    ];

    for (const template of templates) {
      await ctx.db.insert("blogTemplates", template);
    }
    
    return { success: true, count: templates.length };
  },
});
