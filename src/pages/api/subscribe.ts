import { NextApiRequest, NextApiResponse } from "next";
import { Job } from "@/types/job";
import { supabase } from "@/lib/supabaseClient";
import { createPagesServerClient } from "@supabase/auth-helpers-nextjs";
import {
  validateMethod,
  handleApiError,
  validateRequiredFields,
} from "@/lib/api-utils";
import { emailQueue } from "@/lib/email-queue";
import { validateEmailForSubscription } from "@/lib/email-validation";
import { rateLimiters } from "@/lib/rate-limiter";

// Function to notify all subscribers about a new job
export async function notifySubscribers(
  job: Job,
  req?: NextApiRequest,
  res?: NextApiResponse,
) {
  try {
    const client = req && res ? createPagesServerClient({ req, res }) : supabase;
    const { data: subscribers, error } = await client
      .from("subscribers")
      .select("email");

    if (error) {
      throw error;
    }

    if (!subscribers || subscribers.length === 0) {
      return;
    }

    // Use email queue for batch processing
    await emailQueue.addBatch(
      subscribers.map((s) => s.email),
      job,
    );
  } catch (error) {
    throw error;
  }
}

// Main API handler for subscription management
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (!validateMethod(req, res, ["POST"])) return;
  if (!rateLimiters.moderate(req, res)) return;

  try {
    const { email } = req.body;

    const validationError = validateRequiredFields(req.body, ["email"]);
    if (validationError) {
      return res.status(400).json({ error: validationError });
    }

    const emailValidation = validateEmailForSubscription(email);
    if (!emailValidation.valid) {
      return res.status(400).json({ error: emailValidation.error });
    }

    const { error: insertError } = await supabase.from("subscribers").insert([
      {
        email,
        created_at: new Date().toISOString(),
      },
    ]);

    if (insertError?.code === "23505") {
      return res.status(400).json({ error: "Email already subscribed" });
    }

    if (insertError) {
      throw insertError;
    }

    return res.status(200).json({ message: "Successfully subscribed" });
  } catch (error) {
    handleApiError(res, error, "Failed to subscribe");
  }
}
