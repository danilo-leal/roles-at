import { Job } from "@/types/job";
import { JobNotificationEmail } from "@/components/Emails";
import { sendEmail } from "./api-utils";
import { EMAIL_CONFIG } from "./email-config";

type QueuedEmail = {
  email: string;
  job: Job;
};

class EmailQueue {
  private queue: QueuedEmail[] = [];
  private processing = false;
  private batchSize = 10;
  private delayBetweenBatches = 1000; // 1 second

  async add(email: string, job: Job) {
    this.queue.push({ email, job });

    if (!this.processing) {
      this.process();
    }
  }

  async addBatch(emails: string[], job: Job) {
    emails.forEach((email) => this.queue.push({ email, job }));

    if (!this.processing) {
      this.process();
    }
  }

  private async process() {
    if (this.processing || this.queue.length === 0) {
      return;
    }

    this.processing = true;

    while (this.queue.length > 0) {
      const batch = this.queue.splice(0, this.batchSize);

      const results = await Promise.allSettled(
        batch.map(({ email, job }) =>
          sendEmail({
            from: EMAIL_CONFIG.senders.notifications,
            to: email,
            subject: `New role: ${job.title} at ${job.company}`,
            react: JobNotificationEmail({
              company: job.company,
              title: job.title,
              companySlug: job.company_slug,
            }),
          }),
        ),
      );

      // Log failed emails for monitoring
      results.forEach((result, index) => {
        if (result.status === "rejected") {
          console.error("[Email Queue] Failed to send email", {
            email: batch[index].email,
            error: result.reason,
          });
        }
      });

      // Delay between batches to avoid rate limits
      if (this.queue.length > 0) {
        await new Promise((resolve) =>
          setTimeout(resolve, this.delayBetweenBatches),
        );
      }
    }

    this.processing = false;
  }

  getQueueSize() {
    return this.queue.length;
  }

  isProcessing() {
    return this.processing;
  }
}

export const emailQueue = new EmailQueue();
