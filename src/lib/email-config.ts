export const EMAIL_CONFIG = {
  senders: {
    submissions: "Danilo from Roles.at <hello@roles.at>",
    approvals: "Victor from Roles.at <hello@roles.at>",
    rejections: "Roles.at <hello@roles.at>",
    notifications: "Victor from Roles.at <hello@roles.at>",
  },
  subjects: {
    submission: "Job Listing Submitted",
    approval: "Job Listing Approved",
    rejection: "Job Listing Rejected",
    newJob: (title: string, company: string) => `New role: ${title} at ${company}`,
  },
} as const;
