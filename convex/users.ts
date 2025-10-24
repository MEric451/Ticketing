import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const updateUser = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    userId: v.string(),
    // stripeConnectId: v.optional(v.string()),
  },

  handler: async (ctx, { userId, name, email }) => {
    // check if user exists
    const existingUser = await ctx.db
      .query("users")
      .withIndex("by_user_id", (q) => q.eq("userId", userId))
      .first();

      if (existingUser) {
        // update existing user
        await ctx.db.patch(existingUser._id, {
            name,
            email
        });
        return existingUser._id;
      }

    //   create new user
    const newUserId = await ctx.db.insert("users", {
        userId,
        name,
        email,
        stripeConnectId:undefined,
    });
    return newUserId;
  },
});
