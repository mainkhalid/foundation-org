import { mutation, query, action } from "./_generated/server";
import { v } from "convex/values";
import { internal } from "./_generated/api";

/**
 * Submit a contact form message
 */
export const submitMessage = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    message: v.string(),
  },
  handler: async (ctx, args) => {
    const messageId = await ctx.db.insert("contactMessages", {
      name: args.name,
      email: args.email,
      message: args.message,
      status: "unread",
      createdAt: Date.now(),
    });

    // Schedule email notification to admin (optional)
    await ctx.scheduler.runAfter(0, internal.contacts.sendContactNotification, {
      messageId,
      name: args.name,
      email: args.email,
      message: args.message,
    });

    return { 
      success: true, 
      messageId,
      message: "Message sent successfully!" 
    };
  },
});

/**
 * Internal action to send contact notification email
 */
export const sendContactNotification = action({
  args: {
    messageId: v.id("contactMessages"),
    name: v.string(),
    email: v.string(),
    message: v.string(),
  },
  handler: async (ctx, args) => {
    try {
      const settings = await ctx.runQuery(internal.settings.getInternal, { 
        type: "general" 
      });
      
      const adminEmail = settings?.contactEmail;
      
      if (!adminEmail) {
        console.log("No admin email configured, skipping notification");
        return;
      }

      // Import emails API
      const { api } = await import("./_generated/api");
      
      // Use the existing email infrastructure to send notification
      // You can create a dedicated function in emails.ts for this
      console.log(`Contact message received from ${args.name} (${args.email})`);
      console.log(`Message ID: ${args.messageId}`);
      
    } catch (error) {
      console.error("Error sending contact notification:", error);
    }
  },
});

/**
 * Get all contact messages (for admin)
 */
export const getAll = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("contactMessages")
      .order("desc")
      .collect();
  },
});

/**
 * Mark message as read
 */
export const markAsRead = mutation({
  args: { messageId: v.id("contactMessages") },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.messageId, { 
      status: "read",
      readAt: Date.now() 
    });
    return { success: true };
  },
});

/**
 * Delete a contact message
 */
export const deleteMessage = mutation({
  args: { messageId: v.id("contactMessages") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.messageId);
    return { success: true };
  },
});