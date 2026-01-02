import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { internal } from "./_generated/api";
import { Webhook } from "svix";

const http = httpRouter();

// M-Pesa callback handler
http.route({
  path: "/mpesa/callback",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    try {
      const body = await request.json();
      
      // FIX: Use optional chaining to safely access nested properties and avoid crashes on bad payload
      const stkCallback = body?.Body?.stkCallback;
      
      if (!stkCallback) {
        // Return 200 to M-Pesa to stop retries, even if the payload is invalid
        console.error("M-Pesa callback error: Invalid callback body structure.", { body });
        return new Response(JSON.stringify({ ResultCode: 0, ResultDesc: "Invalid callback received" }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      
      const checkoutRequestId = stkCallback.CheckoutRequestID;
      const resultCode = stkCallback.ResultCode;
      
      if (resultCode === 0) {
        // Success
        const callbackMetadata = stkCallback.CallbackMetadata;
        
        // FIX: Use optional chaining and nullish coalescing for safe access to items
        const items: any[] = callbackMetadata?.Item ?? []; 
        
        const receiptNumber = items.find(
          (item: any) => item.Name === "MpesaReceiptNumber"
        )?.Value;
        
        await ctx.runMutation(internal.mpesaInternal.updateDonationStatus, {
          checkoutRequestId,
          status: "completed",
          mpesaReceiptNumber: receiptNumber,
        });
      } else {
        // Failed
        await ctx.runMutation(internal.mpesaInternal.updateDonationStatus, {
          checkoutRequestId,
          status: "failed",
        });
      }
      
      return new Response(JSON.stringify({ ResultCode: 0, ResultDesc: "Success" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } catch (error) {
      console.error("M-Pesa callback error:", error);
      return new Response(JSON.stringify({ ResultCode: 1, ResultDesc: "Failed" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
  }),
});

// Clerk webhook handler
http.route({
  path: "/clerk-webhook",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    try {
      // Get the webhook secret from environment variables
      const webhookSecret = process.env.CLERK_WEBHOOK_SECRET;

      if (!webhookSecret) {
        return new Response("Webhook secret not configured", { status: 500 });
      }

      // Get the headers
      const svix_id = request.headers.get("svix-id");
      const svix_timestamp = request.headers.get("svix-timestamp");
      const svix_signature = request.headers.get("svix-signature");

      if (!svix_id || !svix_timestamp || !svix_signature) {
        return new Response("Missing svix headers", { status: 400 });
      }

      // Get the body
      const payload = await request.text();

      // Create a new Svix instance with your webhook secret
      const wh = new Webhook(webhookSecret);

      let evt;
      try {
        evt = wh.verify(payload, {
          "svix-id": svix_id,
          "svix-timestamp": svix_timestamp,
          "svix-signature": svix_signature,
        });
      } catch (err) {
        console.error("Error verifying webhook:", err);
        return new Response("Invalid signature", { status: 400 });
      }

      // Handle the webhook
      const eventType = evt.type;

      if (eventType === "user.created" || eventType === "user.updated") {
        const { id, email_addresses, first_name, last_name, username, image_url } = evt.data;

        await ctx.runMutation(internal.users.syncUser, {
          clerkId: id,
          email: email_addresses[0]?.email_address || "",
          firstName: first_name || undefined,
          lastName: last_name || undefined,
          username: username || undefined,
          imageUrl: image_url || undefined,
        });
      }

      if (eventType === "user.deleted") {
        const { id } = evt.data;
        
        await ctx.runMutation(internal.users.deleteUserByClerkId, {
          clerkId: id,
        });
      }

      return new Response("Webhook processed", { status: 200 });
    } catch (error) {
      console.error("Error processing webhook:", error);
      return new Response("Internal server error", { status: 500 });
    }
  }),
});

export default http;