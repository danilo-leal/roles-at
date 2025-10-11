import { NextApiRequest, NextApiResponse } from "next";
import { supabase } from "@/lib/supabaseClient";
import {
  validateMethod,
  handleApiError,
  validateRequiredFields,
} from "@/lib/api-utils";
import { validateEmailForSubscription } from "@/lib/email-validation";
import { rateLimiters } from "@/lib/rate-limiter";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (!validateMethod(req, res, ["POST", "DELETE"])) return;
  if (!rateLimiters.lenient(req, res)) return;

  try {
    const { email } = req.method === "POST" ? req.body : req.query;

    const validationError = validateRequiredFields({ email }, ["email"]);
    if (validationError) {
      return res.status(400).json({ error: validationError });
    }

    const emailValidation = validateEmailForSubscription(email as string);
    if (!emailValidation.valid) {
      return res.status(400).json({ error: emailValidation.error });
    }

    const { error: deleteError } = await supabase
      .from("subscribers")
      .delete()
      .eq("email", email);

    if (deleteError) {
      throw deleteError;
    }

    return res.status(200).json({ message: "Successfully unsubscribed" });
  } catch (error) {
    handleApiError(res, error, "Failed to unsubscribe");
  }
}
