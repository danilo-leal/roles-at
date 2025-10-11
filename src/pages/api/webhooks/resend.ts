import { NextApiRequest, NextApiResponse } from "next";
import { validateMethod, handleApiError } from "@/lib/api-utils";

// Resend webhook event types
type ResendWebhookEvent = {
  type:
    | "email.sent"
    | "email.delivered"
    | "email.delivery_delayed"
    | "email.complained"
    | "email.bounced"
    | "email.opened"
    | "email.clicked";
  created_at: string;
  data: {
    email_id: string;
    from: string;
    to: string[];
    subject: string;
    created_at: string;
    [key: string]: unknown;
  };
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (!validateMethod(req, res, ["POST"])) return;

  try {
    // TODO: Verify webhook signature using Resend webhook secret
    // const signature = req.headers['resend-signature'];
    // if (!verifySignature(req.body, signature)) {
    //   return res.status(401).json({ error: 'Invalid signature' });
    // }

    const event: ResendWebhookEvent = req.body;

    // Log the event for monitoring
    console.log("[Resend Webhook]", {
      type: event.type,
      emailId: event.data.email_id,
      to: event.data.to,
      timestamp: event.created_at,
    });

    // Handle different event types
    switch (event.type) {
      case "email.bounced":
        console.error("[Email Bounced]", {
          emailId: event.data.email_id,
          to: event.data.to,
          from: event.data.from,
        });
        // TODO: Mark email as bounced in database
        // TODO: Consider removing from subscribers list
        break;

      case "email.complained":
        console.warn("[Email Complaint]", {
          emailId: event.data.email_id,
          to: event.data.to,
        });
        // TODO: Automatically unsubscribe user
        // TODO: Log complaint for review
        break;

      case "email.delivery_delayed":
        console.warn("[Email Delayed]", {
          emailId: event.data.email_id,
          to: event.data.to,
        });
        break;

      case "email.delivered":
        // Successfully delivered - log for analytics
        break;

      case "email.opened":
        // Track email opens for engagement metrics
        break;

      case "email.clicked":
        // Track link clicks for engagement metrics
        break;
    }

    return res.status(200).json({ received: true });
  } catch (error) {
    handleApiError(res, error, "Webhook processing failed");
  }
}
