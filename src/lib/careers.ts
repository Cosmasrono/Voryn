import { site } from "@/lib/site";

/**
 * Open positions shown on /careers and /careers/[slug].
 *
 * Content is taken from the job adverts in public/careers/*.pdf. To post a new
 * role, add its PDF there and an entry here; to close one, remove its entry.
 */

/** Address the job adverts ask candidates to send their CV to. */
export const applyEmail = site.email;

export type RoleSection = { heading: string; items: { lead?: string; text: string }[] };

export type Role = {
  slug: string;
  title: string;
  tagline: string;
  /** e.g. "Regional Branch Operations" - only where the advert states one */
  dept?: string;
  /** Only where the advert states it */
  type?: string;
  location: string;
  summary: string;
  /** The headline requirement shown in the highlighted box */
  keyRequirement: string;
  sections: RoleSection[];
  needs: string[];
  success: string[];
  whyJoin: string;
  /** ISO date; applications close at the end of this day */
  deadline: string;
  pdf: string;
};

export const roles: Role[] = [
  {
    slug: "branch-manager",
    title: "Branch Manager",
    tagline: "Lead a branch team that helps local businesses grow.",
    location: "Kenya",
    summary:
      "You'll lead the team responsible for daily branch operations, credit decisions and client service. Your goal is to grow the loan portfolio while keeping repayments on track.",
    keyRequirement:
      "A degree or diploma in any field and at least 3 years' experience in microfinance or branch operations.",
    sections: [
      {
        heading: "What you'll do",
        items: [
          {
            lead: "Plan branch growth.",
            text: "Identify local businesses the branch can serve. Set monthly and quarterly targets for new clients, loan disbursements and repayments, then review progress.",
          },
          {
            lead: "Lead the team.",
            text: "Supervise loan officers, agree on individual targets and review their work. Coach staff on client visits, credit assessments and follow-up with borrowers.",
          },
          {
            lead: "Review loan applications.",
            text: "Check repayment capacity, supporting documents and policy compliance. Approve loans within your delegated authority and refer requests above your limit.",
          },
          {
            lead: "Manage arrears.",
            text: "Use portfolio reports to identify missed payments early. Assign recovery actions, review results with officers and follow up until each case is resolved.",
          },
          {
            lead: "Run the branch.",
            text: "Manage finances, check records and enforce internal controls. Safeguard branch assets and customer information, and resolve complaints that staff refer to you.",
          },
          {
            lead: "Report on performance.",
            text: "Submit accurate reports on lending, recoveries and branch finances. Explain gaps against targets and agree on corrective action with your team.",
          },
        ],
      },
    ],
    needs: [
      "A degree or diploma in any field.",
      "At least 3 years' experience in microfinance or branch operations.",
      "Leadership, integrity and accountability, with the ability to coach and supervise staff.",
      "Skills in credit risk assessment, debt recovery, financial management and reporting.",
      "Proficiency in Microsoft Office and AMBS.",
    ],
    success: [
      "Grow the loan portfolio and meet branch revenue and profitability targets.",
      "Keep repayments on schedule, manage credit risk and recover overdue loans.",
      "Help loan officers meet their targets and improve the quality of applications.",
      "Retain clients by delivering consistent service and addressing complaints fairly.",
      "Keep financial records accurate, safeguard client data and follow credit policies.",
    ],
    whyJoin:
      "You'll shape how your branch serves local businesses and coach officers through difficult credit decisions. Internal training and mentoring will help you develop your own leadership skills.",
    deadline: "2026-12-30",
    pdf: "/careers/branch-manager.pdf",
  },
  {
    slug: "relationship-officer",
    title: "Relationship Officer",
    tagline: "Help small business owners find the right loan for their needs.",
    location: "Kenya",
    summary:
      "You'll visit local businesses, bring borrowers together in groups and guide clients from their first loan enquiry through to their final repayment.",
    keyRequirement:
      "A degree or diploma in any field. Previous lending experience is an advantage.",
    sections: [
      {
        heading: "What you'll do",
        items: [
          {
            lead: "Find new clients.",
            text: "Visit businesses, follow up on referrals and introduce prospective borrowers to Voryn's products. Form new groups within your first 6-7 months.",
          },
          {
            lead: "Lead group meetings.",
            text: "Explain fees, repayment dates and borrowing obligations in plain language. Give members time to ask questions and check that they understand the terms.",
          },
          {
            lead: "Assess repayment capacity.",
            text: "Review each client's business income, expenses and existing commitments. Discuss how seasonal changes in sales could affect repayments.",
          },
          {
            lead: "Process loan applications.",
            text: "Check documents, follow up on missing information and submit complete files for review. Keep clients informed as their applications progress.",
          },
          {
            lead: "Collect repayments.",
            text: "Remind clients of due dates, collect and record payments, and follow up promptly on overdue loans. Agree on next steps and document each conversation.",
          },
          {
            lead: "Monitor the portfolio.",
            text: "Check how clients use their loans, flag repayment risks and submit accurate reports on time. Protect customer information in the field and at the branch.",
          },
        ],
      },
    ],
    needs: [
      "A degree or diploma in any field. Prior lending experience is an advantage.",
      "Computer literacy and proficiency in Microsoft Excel and PowerPoint.",
      "Clear communication, critical thinking and close attention to detail.",
      "Honesty, integrity and the ability to meet targets while maintaining client trust.",
    ],
    success: [
      "Manage 15-20 groups serving about 350-400 borrowers in total.",
      "Conduct 3-4 group meetings a day and follow up on clients' questions.",
      "Meet targets for new borrowers and loan disbursements while maintaining strong repayment rates.",
      "Retain clients, keep records accurate and report overdue accounts promptly.",
    ],
    whyJoin:
      "You'll learn how different businesses earn and spend money. Field visits, training and mentoring will help you sharpen your credit judgement and give clients practical advice.",
    deadline: "2026-12-30",
    pdf: "/careers/relationship-officer.pdf",
  },
  {
    slug: "administration-officer",
    title: "Administration Officer",
    tagline: "Help branches run smoothly and keep clients informed.",
    dept: "Regional Branch Operations",
    type: "Full-time",
    location: "Kenya",
    summary:
      "You'll support every branch in your region, oversee loan processing and help clients understand their loans. You'll also reconcile accounts and report branch performance.",
    keyRequirement:
      "A degree or diploma in any field and at least 2 years' experience in loan processing, credit administration or operations, microfinance, banking or SACCOs.",
    sections: [
      {
        heading: "Branch operations and lending",
        items: [
          {
            text: "Coordinate daily support for all branches in your region. Supervise loan processing and check that each disbursement follows procedures and stays within approved limits.",
          },
          {
            text: "Check the credit history of new and repeat applicants. Explain processing fees, penalties, insurance and payment methods, then confirm that clients understand the loan terms.",
          },
          {
            text: "Monitor lending, collections and client satisfaction at each branch and report findings to management.",
          },
        ],
      },
      {
        heading: "Administration and client service",
        items: [
          {
            text: "Send Head Office daily, weekly and monthly reports on branch activities. Include disbursements, collections and any issues that still need attention.",
          },
          {
            text: "Record transactions, loan approvals and client communications accurately in the management system. Respond promptly to client questions and resolve complaints.",
          },
          {
            text: "Work with the admin team to brief branches on system updates and check that staff apply them.",
          },
        ],
      },
      {
        heading: "Financial management",
        items: [
          {
            text: "Monitor spending on office supplies, utilities and other operating costs. Review petty cash requests, check how branches use the funds and record each expense.",
          },
          {
            text: "Reconcile branch accounts, including repayments and expenses. Coordinate the consolidation of Airtel lines, reconcile airtime and M-Pesa transactions, and resolve discrepancies promptly.",
          },
          {
            text: "Work with the collections team to track due dates, identify overdue payments and take corrective action.",
          },
        ],
      },
      {
        heading: "Compliance and risk management",
        items: [
          {
            text: "Ensure lending, collections and daily operations follow local financial regulations and company policy.",
          },
          {
            text: "Identify financial and operational risks, including fraud and non-compliance. Report concerns to senior management and recommend corrective action.",
          },
          {
            text: "Provide internal auditors with the documents and transaction records they request.",
          },
        ],
      },
    ],
    needs: [
      "A degree or diploma in any field.",
      "At least 2 years' experience in loan processing, credit administration or operations, microfinance, banking or SACCO operations.",
      "Strong Excel and reporting skills, integrity and attention to detail.",
      "Experience with a loan management system is an advantage.",
    ],
    success: [
      "Branches follow lending procedures and keep disbursements within approved limits.",
      "Clients understand loan costs and repayment terms, and staff resolve complaints promptly.",
      "Reports reach Head Office on time. Branch accounts and supporting records agree.",
      "Teams act quickly on arrears, discrepancies and audit findings.",
    ],
    whyJoin:
      "Work across branches and learn from credit, finance and collections teams. Training and mentoring will help you develop your skills in financial controls and client service.",
    deadline: "2026-12-30",
    pdf: "/careers/administration-officer.pdf",
  },
];

export const roleBySlug = (slug: string) => roles.find((r) => r.slug === slug);

/**
 * Images of the advert's pages (public/careers/<slug>-p1.png, -p2.png), rendered
 * from the PDF so the advert shows exactly as designed on every device - phones
 * often can't display a PDF inside a page. Re-render them if the PDF changes.
 */
export const advertPages = (role: Role) => [
  `/careers/${role.slug}-p1.png`,
  `/careers/${role.slug}-p2.png`,
];

/** mailto link with the subject line the adverts ask for (the role title). */
export const applyHref = (role: Role) =>
  `mailto:${applyEmail}?subject=${encodeURIComponent(role.title)}`;

/** The moment applications close: the end of the deadline day, Nairobi time. */
export const deadlineEnd = (iso: string) => `${iso}T23:59:59+03:00`;

/** "30 December 2026" */
export const formatDeadline = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
