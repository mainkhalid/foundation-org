import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { UserJSON } from "@clerk/backend";

// Fetch all users from Clerk and sync with Convex
export const getAllUsers = query({
  args: {},
  handler: async (ctx) => {
    try {
      // Get all users from the Convex database
      const users = await ctx.db.query("users").collect();
      
      // Sort by creation date (newest first)
      users.sort((a, b) => b.createdAt - a.createdAt);
      
      return users;
    } catch (error) {
      console.error("Error fetching users:", error);
      return [];
    }
  },
});

// Get a single user by Clerk ID
export const getUserByClerkId = query({
  args: {
    clerkId: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await ctx.db
      .query("users")
      .filter((q) => q.eq(q.field("clerkId"), args.clerkId))
      .first();
    
    return user;
  },
});

// Sync user from Clerk webhook (called when user signs up or updates profile)
export const syncUser = mutation({
  args: {
    clerkId: v.string(),
    email: v.string(),
    firstName: v.optional(v.string()),
    lastName: v.optional(v.string()),
    username: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    try {
      // Check if user already exists
      const existingUser = await ctx.db
        .query("users")
        .filter((q) => q.eq(q.field("clerkId"), args.clerkId))
        .first();

      if (existingUser) {
        // Update existing user
        await ctx.db.patch(existingUser._id, {
          email: args.email,
          firstName: args.firstName,
          lastName: args.lastName,
          username: args.username,
          imageUrl: args.imageUrl,
          updatedAt: Date.now(),
        });
        
        return {
          success: true,
          userId: existingUser._id,
          message: "User updated successfully",
        };
      } else {
        // Create new user
        const userId = await ctx.db.insert("users", {
          clerkId: args.clerkId,
          email: args.email,
          firstName: args.firstName,
          lastName: args.lastName,
          username: args.username,
          imageUrl: args.imageUrl,
          role: "user", // Default role
          createdAt: Date.now(),
          updatedAt: Date.now(),
        });

        return {
          success: true,
          userId,
          message: "User created successfully",
        };
      }
    } catch (error) {
      console.error("Error syncing user:", error);
      return {
        success: false,
        error: "Failed to sync user",
      };
    }
  },
});

// Update user role (admin only)
export const updateUserRole = mutation({
  args: {
    userId: v.string(), // Clerk ID
    role: v.string(),
  },
  handler: async (ctx, args) => {
    try {
      // Get the current user making the request
      const identity = await ctx.auth.getUserIdentity();
      
      if (!identity) {
        return {
          success: false,
          error: "Unauthorized: User not authenticated",
        };
      }

      // Check if current user is an admin
      const currentUser = await ctx.db
        .query("users")
        .filter((q) => q.eq(q.field("clerkId"), identity.subject))
        .first();

      if (!currentUser || currentUser.role !== "admin") {
        return {
          success: false,
          error: "Unauthorized: Only admins can update user roles",
        };
      }

      // Find the user to update
      const userToUpdate = await ctx.db
        .query("users")
        .filter((q) => q.eq(q.field("clerkId"), args.userId))
        .first();

      if (!userToUpdate) {
        return {
          success: false,
          error: "User not found",
        };
      }

      // Validate role
      const validRoles = ["admin", "moderator", "user"];
      if (!validRoles.includes(args.role)) {
        return {
          success: false,
          error: "Invalid role",
        };
      }

      // Update the user's role
      await ctx.db.patch(userToUpdate._id, {
        role: args.role,
        updatedAt: Date.now(),
      });

      return {
        success: true,
        message: `User role updated to ${args.role}`,
      };
    } catch (error) {
      console.error("Error updating user role:", error);
      return {
        success: false,
        error: "Failed to update user role",
      };
    }
  },
});

// Delete user (admin only)
export const deleteUser = mutation({
  args: {
    userId: v.string(), // Clerk ID
  },
  handler: async (ctx, args) => {
    try {
      // Get the current user making the request
      const identity = await ctx.auth.getUserIdentity();
      
      if (!identity) {
        return {
          success: false,
          error: "Unauthorized: User not authenticated",
        };
      }

      // Check if current user is an admin
      const currentUser = await ctx.db
        .query("users")
        .filter((q) => q.eq(q.field("clerkId"), identity.subject))
        .first();

      if (!currentUser || currentUser.role !== "admin") {
        return {
          success: false,
          error: "Unauthorized: Only admins can delete users",
        };
      }

      // Find the user to delete
      const userToDelete = await ctx.db
        .query("users")
        .filter((q) => q.eq(q.field("clerkId"), args.userId))
        .first();

      if (!userToDelete) {
        return {
          success: false,
          error: "User not found",
        };
      }

      // Prevent deleting yourself
      if (userToDelete.clerkId === identity.subject) {
        return {
          success: false,
          error: "You cannot delete your own account",
        };
      }

      // Delete the user
      await ctx.db.delete(userToDelete._id);

      return {
        success: true,
        message: "User deleted successfully",
      };
    } catch (error) {
      console.error("Error deleting user:", error);
      return {
        success: false,
        error: "Failed to delete user",
      };
    }
  },
});

// Get users count by role
export const getUsersCountByRole = query({
  args: {},
  handler: async (ctx) => {
    try {
      const users = await ctx.db.query("users").collect();
      
      const counts = {
        admin: users.filter((u) => u.role === "admin").length,
        moderator: users.filter((u) => u.role === "moderator").length,
        user: users.filter((u) => !u.role || u.role === "user").length,
        total: users.length,
      };

      return counts;
    } catch (error) {
      console.error("Error getting users count:", error);
      return {
        admin: 0,
        moderator: 0,
        user: 0,
        total: 0,
      };
    }
  },
});

// Internal mutation to delete user by Clerk ID (used by webhooks)
export const deleteUserByClerkId = mutation({
  args: {
    clerkId: v.string(),
  },
  handler: async (ctx, args) => {
    try {
      const user = await ctx.db
        .query("users")
        .filter((q) => q.eq(q.field("clerkId"), args.clerkId))
        .first();

      if (user) {
        await ctx.db.delete(user._id);
        return {
          success: true,
          message: "User deleted successfully",
        };
      }

      return {
        success: false,
        error: "User not found",
      };
    } catch (error) {
      console.error("Error deleting user:", error);
      return {
        success: false,
        error: "Failed to delete user",
      };
    }
  },
});