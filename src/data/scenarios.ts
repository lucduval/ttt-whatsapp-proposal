export type UserTypeId = "client" | "lead" | "staff" | "unknown";

export interface UserType {
  id: UserTypeId;
  label: string;
  icon: string;
  description: string;
  badgeType: "client" | "lead" | "staff" | "unknown";
  identificationFlow: string[];
}

export interface ChatMessage {
  id: string;
  isBot: boolean;
  type: "text" | "document" | "list" | "confirmation" | "success" | "card";
  content?: string;
  // For document
  fileName?: string;
  // For list/card
  options?: string[];
  cardData?: { label: string; value: string }[];
  // For confirmation
  confirmText?: string;
  cancelText?: string;
  // For success
  reference?: string;
  delayMs?: number;
}

export interface Tool {
  id: string;
  userTypeId: UserTypeId;
  name: string;
  description: string;
  icon: string;
  badge: "CRM Read" | "CRM Write" | "Document" | "AI Routed";
  systemsTouched: string[];
  chatSimulation: ChatMessage[];
}

export const userTypes: UserType[] = [
  {
    id: "client",
    label: "Existing Client",
    icon: "User",
    description: "An existing client interacting with their advisor or accessing their profile.",
    badgeType: "client",
    identificationFlow: ["WhatsApp number", "Contacts in Dynamics", "Matched", "Greeted by first name"],
  },
  {
    id: "lead",
    label: "Lead",
    icon: "Star",
    description: "A prospective client who is onboarding or seeking a quote.",
    badgeType: "lead",
    identificationFlow: ["WhatsApp number", "Leads in Dynamics", "Matched", "Department identified", "Checklist checked"],
  },
  {
    id: "staff",
    label: "Internal Staff",
    icon: "Briefcase",
    description: "A TTT staff member performing CRM actions on the go.",
    badgeType: "staff",
    identificationFlow: ["WhatsApp number", "Users in Dynamics", "Staff identified", "Staff menu presented"],
  },
  {
    id: "unknown",
    label: "Unknown Person",
    icon: "HelpCircle",
    description: "An unrecognised number hitting the bot for the first time.",
    badgeType: "unknown",
    identificationFlow: ["WhatsApp number", "No match found", "Identity flow begins"],
  },
];

export const tools: Tool[] = [
  // Existing Client
  {
    id: "client-view-crm",
    userTypeId: "client",
    name: "View CRM Details",
    description: "Allow clients to view their structured CRM data instantly.",
    icon: "Contact",
    badge: "CRM Read",
    systemsTouched: ["Dynamics 365"],
    chatSimulation: [
      { id: "1", isBot: false, type: "text", content: "Can I get my details on file please?", delayMs: 800 },
      { id: "2", isBot: true, type: "text", content: "Hi Sarah! Here are your details we have on file:", delayMs: 1200 },
      {
        id: "3", isBot: true, type: "card",
        cardData: [
          { label: "Name", value: "Sarah Dlamini" },
          { label: "ID Number", value: "8805230912081" },
          { label: "Tax Number", value: "0123456789" },
          { label: "Email", value: "sarah@example.com" },
          { label: "Phone", value: "+27 82 555 0199" },
        ],
        delayMs: 600
      },
      { id: "4", isBot: true, type: "text", content: "Is everything up to date? Reply *update* if you need to change anything.", delayMs: 1000 },
    ],
  },
  {
    id: "client-insurance-queries",
    userTypeId: "client",
    name: "Insurance Queries",
    description: "Clients can interrogate their active policies.",
    icon: "ShieldAlert",
    badge: "CRM Read",
    systemsTouched: ["Dynamics 365"],
    chatSimulation: [
      { id: "1", isBot: false, type: "text", content: "What life cover do I have?", delayMs: 800 },
      { id: "2", isBot: true, type: "text", content: "You currently have the following active policies:", delayMs: 1200 },
      {
        id: "3", isBot: true, type: "card",
        cardData: [
          { label: "Policy Type", value: "Life Cover" },
          { label: "Policy Number", value: "POL-99218" },
          { label: "Premium", value: "R 850.00" },
          { label: "Cover Amount", value: "R 2,500,000" },
        ],
        delayMs: 800
      },
      { id: "4", isBot: true, type: "text", content: "Would you like more detail on any of these? Reply with the policy number.", delayMs: 1000 },
    ]
  },
  {
    id: "client-tax-queries",
    userTypeId: "client",
    name: "Tax Queries",
    description: "Instantly retrieve tax numbers and info.",
    icon: "Calculator",
    badge: "CRM Read",
    systemsTouched: ["Dynamics 365"],
    chatSimulation: [
      { id: "1", isBot: false, type: "text", content: "What's my tax number?", delayMs: 600 },
      { id: "2", isBot: true, type: "text", content: "Your tax number on file is: *9876543210*", delayMs: 1000 },
      { id: "3", isBot: true, type: "text", content: "If this doesn't look right, reply *update* and I'll flag it to your consultant.", delayMs: 800 },
    ]
  },
  {
    id: "client-insurance-claim",
    userTypeId: "client",
    name: "Insurance Claim Submission",
    description: "Structured multi-step process for filing a claim.",
    icon: "FileSignature",
    badge: "CRM Write",
    systemsTouched: ["Dynamics 365", "SharePoint"],
    chatSimulation: [
      { id: "1", isBot: false, type: "text", content: "I need to submit a claim", delayMs: 800 },
      { id: "2", isBot: true, type: "text", content: "I can help with that. What type of claim would you like to submit?", delayMs: 1000 },
      { id: "3", isBot: true, type: "list", options: ["Income Protection", "Life", "Disability", "Short-term"], delayMs: 600 },
      { id: "4", isBot: false, type: "text", content: "Income protection", delayMs: 1500 },
      { id: "5", isBot: true, type: "text", content: "I've started your income protection claim. What was the date of the incident?", delayMs: 1200 },
      { id: "6", isBot: false, type: "text", content: "14 March 2025", delayMs: 2000 },
      { id: "7", isBot: true, type: "text", content: "Thank you. Please briefly describe what happened.", delayMs: 1000 },
      { id: "8", isBot: false, type: "text", content: "I was involved in a car accident and have been unable to work", delayMs: 3000 },
      { id: "9", isBot: true, type: "text", content: "I'm sorry to hear that. Have you seen a doctor? (Yes / No)", delayMs: 1200 },
      { id: "10", isBot: false, type: "text", content: "Yes", delayMs: 1000 },
      { id: "11", isBot: true, type: "text", content: "Please send me your medical certificate or any supporting documents.", delayMs: 1000 },
      { id: "12", isBot: false, type: "document", fileName: "medical_certificate.pdf", delayMs: 2500 },
      { id: "13", isBot: true, type: "text", content: "Document received ✓. Here is a summary of your claim:", delayMs: 1800 },
      { id: "14", isBot: true, type: "card", cardData: [
        { label: "Type", value: "Income Protection" },
        { label: "Date", value: "14 March 2025" },
        { label: "Description", value: "Car accident, unable to work" },
        { label: "Documents", value: "1 attached" }
      ], delayMs: 500 },
      { id: "15", isBot: true, type: "confirmation", confirmText: "Confirm", cancelText: "Cancel", delayMs: 500 },
      { id: "16", isBot: false, type: "text", content: "Confirm", delayMs: 1500 },
      { id: "17", isBot: true, type: "success", content: "Your claim has been submitted. Your consultant will be in touch within 2 business days.", reference: "CLM-2025-00847", delayMs: 1500 },
    ]
  },
  {
    id: "client-doc-upload",
    userTypeId: "client",
    name: "Document Upload",
    description: "Upload ad-hoc documents directly to SharePoint.",
    icon: "UploadCloud",
    badge: "Document",
    systemsTouched: ["SharePoint", "Dynamics 365"],
    chatSimulation: [
      { id: "1", isBot: false, type: "document", fileName: "payslip-jan.pdf", delayMs: 800 },
      { id: "2", isBot: true, type: "text", content: "I received your document. What type of document is this?", delayMs: 1500 },
      { id: "3", isBot: true, type: "list", options: ["ID Document", "Payslip", "Bank Statement", "Tax Certificate", "Other"], delayMs: 600 },
      { id: "4", isBot: false, type: "text", content: "Payslip", delayMs: 2000 },
      { id: "5", isBot: true, type: "success", content: "Your payslip has been saved to your profile and attached to your record. Your consultant has been notified.", delayMs: 1200 },
    ]
  },
  {
    id: "client-case-status",
    userTypeId: "client",
    name: "Case Status Update",
    description: "Check progress of existing cases.",
    icon: "Activity",
    badge: "CRM Read",
    systemsTouched: ["Dynamics 365"],
    chatSimulation: [
      { id: "1", isBot: false, type: "text", content: "What's happening with my claim?", delayMs: 800 },
      { id: "2", isBot: true, type: "text", content: "You have 1 open case. Here are the details:", delayMs: 1200 },
      { id: "3", isBot: true, type: "card", cardData: [
        { label: "Case Ref", value: "CSE-2025-0012" },
        { label: "Type", value: "Claim Processing" },
        { label: "Status", value: "In Progress" },
        { label: "Last Updated", value: "Yesterday" },
      ], delayMs: 600 },
      { id: "4", isBot: true, type: "text", content: "Your consultant James is handling this. Would you like me to ask him to give you a call?", delayMs: 1000 },
    ]
  },
  {
    id: "client-referral",
    userTypeId: "client",
    name: "Referral Capture",
    description: "Capture referral details to automatically create a lead.",
    icon: "UserPlus",
    badge: "CRM Write",
    systemsTouched: ["Dynamics 365"],
    chatSimulation: [
      { id: "1", isBot: false, type: "text", content: "I have a friend who needs financial advice", delayMs: 800 },
      { id: "2", isBot: true, type: "text", content: "That's great, thank you! I'll pass their details on to the team. What is your friend's name?", delayMs: 1200 },
      { id: "3", isBot: false, type: "text", content: "Michael Johnson", delayMs: 2000 },
      { id: "4", isBot: true, type: "text", content: "What is the best number to reach Michael on?", delayMs: 1000 },
      { id: "5", isBot: false, type: "text", content: "082 555 1234", delayMs: 1500 },
      { id: "6", isBot: true, type: "text", content: "Which service are they interested in?", delayMs: 1000 },
      { id: "7", isBot: true, type: "list", options: ["Insurance", "Tax", "Accounting", "Financial Planning"], delayMs: 500 },
      { id: "8", isBot: false, type: "text", content: "Insurance", delayMs: 1500 },
      { id: "9", isBot: true, type: "success", content: "Thank you! Michael's details have been passed to our insurance team. We'll be in touch with him shortly.", delayMs: 1500 },
    ]
  },
  {
    id: "client-escalation",
    userTypeId: "client",
    name: "Escalation to Human",
    description: "Smooth hand-off to human consultant.",
    icon: "Headset",
    badge: "AI Routed",
    systemsTouched: ["Dynamics 365", "Teams"],
    chatSimulation: [
      { id: "1", isBot: false, type: "text", content: "I want to speak to someone", delayMs: 800 },
      { id: "2", isBot: true, type: "text", content: "No problem, I'll flag this for your consultant right away. Is there anything specific you'd like them to help you with?", delayMs: 1200 },
      { id: "3", isBot: false, type: "text", content: "I have a question about my policy renewal", delayMs: 2000 },
      { id: "4", isBot: true, type: "success", content: "Got it. I've notified James, your assigned consultant, and shared your message. He will be in touch within 1 business day.", delayMs: 1500 },
    ]
  },
  {
    id: "client-faq",
    userTypeId: "client",
    name: "General FAQ Support",
    description: "AI-driven responses to standard queries.",
    icon: "MessageSquare",
    badge: "AI Routed",
    systemsTouched: ["OpenAI", "SharePoint Knowledge Base"],
    chatSimulation: [
      { id: "1", isBot: false, type: "text", content: "What documents do I need for a tax return?", delayMs: 800 },
      { id: "2", isBot: true, type: "text", content: "For a personal tax return you typically need:\n• IRP5 certificates\n• Medical aid certificates\n• Retirement annuity certificates\n• IT3(b) for interest/dividends\n• Logbook (if claiming travel)", delayMs: 1500 },
      { id: "3", isBot: true, type: "text", content: "This is general guidance. For advice specific to your situation, your consultant can assist — reply *consultant* to reach them.", delayMs: 1200 }
    ]
  },

  // Lead
  {
    id: "lead-checklist",
    userTypeId: "lead",
    name: "Outstanding Checklist",
    description: "Guides prospects through remaining requirements.",
    icon: "ListTodo",
    badge: "CRM Read",
    systemsTouched: ["Dynamics 365"],
    chatSimulation: [
      { id: "1", isBot: true, type: "text", content: "Hi David! Welcome back. Before we continue, here's what's still outstanding for your onboarding:", delayMs: 800 },
      { id: "2", isBot: true, type: "list", options: ["✓ ID Document received", "✗ Payslip outstanding", "✗ Letter of Engagement not signed"], delayMs: 600 },
      { id: "3", isBot: true, type: "text", content: "Would you like to take care of these now? Reply *yes* to continue.", delayMs: 800 },
    ]
  },
  {
    id: "lead-doc-submit",
    userTypeId: "lead",
    name: "Document Submission",
    description: "Lead document capture linking to onboarding.",
    icon: "FileUp",
    badge: "Document",
    systemsTouched: ["SharePoint", "Dynamics 365"],
    chatSimulation: [
      { id: "1", isBot: true, type: "text", content: "Please send me your payslip when you're ready.", delayMs: 800 },
      { id: "2", isBot: false, type: "document", fileName: "payslip_march.pdf", delayMs: 2500 },
      { id: "3", isBot: true, type: "success", content: "Payslip received and saved. Your onboarding checklist has been updated.", delayMs: 1500 },
      { id: "4", isBot: true, type: "list", options: ["✓ ID Document received", "✓ Payslip received", "✗ Letter of Engagement not signed"], delayMs: 600 },
    ]
  },
  {
    id: "lead-loe",
    userTypeId: "lead",
    name: "Letter of Engagement",
    description: "Tracking external signing statuses.",
    icon: "PenTool",
    badge: "Document",
    systemsTouched: ["DocuSign", "Dynamics 365"],
    chatSimulation: [
      { id: "1", isBot: true, type: "text", content: "The last outstanding item is your Letter of Engagement. I've sent a signing request to your email address — please check your inbox.", delayMs: 1000 },
      { id: "2", isBot: true, type: "text", content: "Once signed, your onboarding will be complete.", delayMs: 800 },
      { id: "3", isBot: true, type: "success", content: "Your Letter of Engagement has been signed. Welcome to TTT, David! Your consultant will be in touch to get started.", delayMs: 3000 }
    ]
  },
  {
    id: "lead-conversion",
    userTypeId: "lead",
    name: "Lead to Contact Conversion",
    description: "Automated transition in CRM upon completion.",
    icon: "ArrowRightCircle",
    badge: "CRM Write",
    systemsTouched: ["Dynamics 365"],
    chatSimulation: [
      { id: "1", isBot: true, type: "success", content: "All your onboarding items are complete. I've activated your account and your consultant James has been notified.", delayMs: 1000 },
      { id: "2", isBot: true, type: "text", content: "You're now a TTT client. Welcome! You now have full access to all our services through this chat.", delayMs: 800 }
    ]
  },
  {
    id: "lead-onboarding-insurance",
    userTypeId: "lead",
    name: "Department-specific Onboarding",
    description: "Intelligent routing based on department interest.",
    icon: "Building",
    badge: "AI Routed",
    systemsTouched: ["Dynamics 365", "OpenAI"],
    chatSimulation: [
      { id: "1", isBot: true, type: "text", content: "I can see you're enquiring about insurance. What would you like to do?", delayMs: 1000 },
      { id: "2", isBot: true, type: "list", options: ["Get a quote", "Understand my options", "Submit documents", "Speak to a consultant"], delayMs: 600 },
      { id: "3", isBot: false, type: "text", content: "Get a quote", delayMs: 1500 },
      { id: "4", isBot: true, type: "text", content: "I'll need a few details to prepare a quote. What type of cover are you looking for?", delayMs: 1200 },
      { id: "5", isBot: true, type: "list", options: ["Life", "Disability", "Income Protection", "Short-term"], delayMs: 600 },
    ]
  },

  // Staff
  {
    id: "staff-lead-create",
    userTypeId: "staff",
    name: "Lead Creation",
    description: "Create leads directly via chat.",
    icon: "UserPlus2",
    badge: "CRM Write",
    systemsTouched: ["Dynamics 365"],
    chatSimulation: [
      { id: "1", isBot: false, type: "text", content: "Add a new lead", delayMs: 800 },
      { id: "2", isBot: true, type: "text", content: "Sure. What is the lead's full name?", delayMs: 800 },
      { id: "3", isBot: false, type: "text", content: "Priya Naidoo", delayMs: 1500 },
      { id: "4", isBot: true, type: "text", content: "Phone number?", delayMs: 600 },
      { id: "5", isBot: false, type: "text", content: "083 444 2222", delayMs: 1200 },
      { id: "6", isBot: true, type: "text", content: "Email address?", delayMs: 600 },
      { id: "7", isBot: false, type: "text", content: "priya@email.com", delayMs: 1800 },
      { id: "8", isBot: true, type: "text", content: "Which department?", delayMs: 800 },
      { id: "9", isBot: true, type: "list", options: ["Insurance", "Tax", "Accounting", "Financial Planning"], delayMs: 500 },
      { id: "10", isBot: false, type: "text", content: "Financial Planning", delayMs: 1500 },
      { id: "11", isBot: true, type: "text", content: "Here's a summary before I save:", delayMs: 1200 },
      { id: "12", isBot: true, type: "card", cardData: [
        { label: "Name", value: "Priya Naidoo" },
        { label: "Phone", value: "083 444 2222" },
        { label: "Email", value: "priya@email.com" },
        { label: "Dept", value: "Financial Planning" }
      ], delayMs: 500 },
      { id: "13", isBot: true, type: "confirmation", confirmText: "Confirm", cancelText: "Cancel", delayMs: 500 },
      { id: "14", isBot: false, type: "text", content: "Confirm", delayMs: 1500 },
      { id: "15", isBot: true, type: "success", content: "Lead created.", reference: "LD-2025-04421", delayMs: 1500 }
    ]
  },
  {
    id: "staff-client-lookup",
    userTypeId: "staff",
    name: "Client Lookup",
    description: "Instantly retrieve comprehensive client overviews.",
    icon: "Search",
    badge: "CRM Read",
    systemsTouched: ["Dynamics 365"],
    chatSimulation: [
      { id: "1", isBot: false, type: "text", content: "Look up Sarah Dlamini", delayMs: 800 },
      { id: "2", isBot: true, type: "text", content: "Here's what I found:", delayMs: 1200 },
      { id: "3", isBot: true, type: "card", cardData: [
        { label: "Name", value: "Sarah Dlamini" },
        { label: "ID", value: "8805230912081" },
        { label: "Phone", value: "+27 82 555 0199" },
        { label: "Active Policies", value: "2" },
        { label: "Open Cases", value: "1" }
      ], delayMs: 800 },
      { id: "4", isBot: true, type: "text", content: "Reply *cases*, *policies*, or *invoices* to see more detail.", delayMs: 1000 },
    ]
  },
  {
    id: "staff-task-create",
    userTypeId: "staff",
    name: "Task Creation",
    description: "Assign activities on the go.",
    icon: "CheckSquare",
    badge: "CRM Write",
    systemsTouched: ["Dynamics 365"],
    chatSimulation: [
      { id: "1", isBot: false, type: "text", content: "Create a task", delayMs: 800 },
      { id: "2", isBot: true, type: "text", content: "Which client is this for?", delayMs: 800 },
      { id: "3", isBot: false, type: "text", content: "Sarah Dlamini", delayMs: 1500 },
      { id: "4", isBot: true, type: "text", content: "What's the task?", delayMs: 800 },
      { id: "5", isBot: false, type: "text", content: "Follow up on outstanding payslip", delayMs: 2500 },
      { id: "6", isBot: true, type: "text", content: "Due date?", delayMs: 800 },
      { id: "7", isBot: false, type: "text", content: "25 March", delayMs: 1200 },
      { id: "8", isBot: true, type: "text", content: "Priority?", delayMs: 800 },
      { id: "9", isBot: true, type: "list", options: ["High", "Medium", "Low"], delayMs: 500 },
      { id: "10", isBot: false, type: "text", content: "High", delayMs: 1000 },
      { id: "11", isBot: true, type: "success", content: "Task created and assigned to you. Due 25 March.", delayMs: 1200 }
    ]
  },
  {
    id: "staff-send-invoice",
    userTypeId: "staff",
    name: "Send Invoice to Client",
    description: "Fires an invoice via WhatsApp directly to client.",
    icon: "Receipt",
    badge: "CRM Read",
    systemsTouched: ["Dynamics 365", "SharePoint"],
    chatSimulation: [
      { id: "1", isBot: false, type: "text", content: "Send invoice to Sarah Dlamini", delayMs: 800 },
      { id: "2", isBot: true, type: "text", content: "I found 2 recent invoices for Sarah:", delayMs: 1200 },
      { id: "3", isBot: true, type: "list", options: ["INV-2025-0091 (R4,500 — Due 31 Mar)", "INV-2025-0078 (R2,200 — Paid)"], delayMs: 600 },
      { id: "4", isBot: false, type: "text", content: "INV-2025-0091", delayMs: 1500 },
      { id: "5", isBot: true, type: "text", content: "Sending INV-2025-0091 (R4,500) to Sarah on +27 82 XXX XXXX.", delayMs: 1000 },
      { id: "6", isBot: true, type: "confirmation", confirmText: "Confirm", cancelText: "Cancel", delayMs: 500 },
      { id: "7", isBot: false, type: "text", content: "Confirm", delayMs: 1000 },
      { id: "8", isBot: true, type: "success", content: "Invoice sent to Sarah via WhatsApp. Logged on her timeline.", delayMs: 1500 }
    ]
  },
  {
    id: "staff-view-cases",
    userTypeId: "staff",
    name: "View My Cases",
    description: "Dashboard alternative for rapid case checking.",
    icon: "LayoutDashboard",
    badge: "CRM Read",
    systemsTouched: ["Dynamics 365"],
    chatSimulation: [
      { id: "1", isBot: false, type: "text", content: "Show my open cases", delayMs: 800 },
      { id: "2", isBot: true, type: "text", content: "You have 3 open cases:", delayMs: 1000 },
      { id: "3", isBot: true, type: "card", cardData: [
        { label: "Ref", value: "CSE-2025-0012" },
        { label: "Client", value: "Sarah Dlamini" },
        { label: "Type", value: "Claim" }
      ], delayMs: 500 },
      { id: "4", isBot: true, type: "card", cardData: [
        { label: "Ref", value: "CSE-2025-0014" },
        { label: "Client", value: "John Doe" },
        { label: "Type", value: "Query" }
      ], delayMs: 500 },
      { id: "5", isBot: true, type: "text", content: "Reply with a case reference for full details.", delayMs: 800 }
    ]
  },
  {
    id: "staff-case-create",
    userTypeId: "staff",
    name: "Case Creation",
    description: "Log issues instantly.",
    icon: "FolderPlus",
    badge: "CRM Write",
    systemsTouched: ["Dynamics 365"],
    chatSimulation: [
      { id: "1", isBot: false, type: "text", content: "Create a case", delayMs: 800 },
      { id: "2", isBot: true, type: "text", content: "Which client?", delayMs: 800 },
      { id: "3", isBot: false, type: "text", content: "Michael van der Merwe", delayMs: 1500 },
      { id: "4", isBot: true, type: "text", content: "Case type?", delayMs: 800 },
      { id: "5", isBot: true, type: "list", options: ["Claim", "Query", "Complaint", "Admin", "Other"], delayMs: 500 },
      { id: "6", isBot: false, type: "text", content: "Claim", delayMs: 1200 },
      { id: "7", isBot: true, type: "text", content: "Brief description?", delayMs: 800 },
      { id: "8", isBot: false, type: "text", content: "Client is disputing a premium increase on life policy", delayMs: 3000 },
      { id: "9", isBot: true, type: "text", content: "Priority?", delayMs: 800 },
      { id: "10", isBot: true, type: "list", options: ["High", "Medium", "Low"], delayMs: 500 },
      { id: "11", isBot: false, type: "text", content: "Medium", delayMs: 1000 },
      { id: "12", isBot: true, type: "success", content: "Case CSE-2025-00312 created and linked to Michael's record.", delayMs: 1500 }
    ]
  },
  {
    id: "staff-upload-loe",
    userTypeId: "staff",
    name: "Upload Letter of Engagement",
    description: "Filing signed physical documents.",
    icon: "FileSpreadsheet",
    badge: "Document",
    systemsTouched: ["SharePoint", "Dynamics 365"],
    chatSimulation: [
      { id: "1", isBot: false, type: "text", content: "Upload LoE for David Mokoena", delayMs: 800 },
      { id: "2", isBot: true, type: "text", content: "Please send me the Letter of Engagement PDF for David Mokoena.", delayMs: 1200 },
      { id: "3", isBot: false, type: "document", fileName: "LoE_DavidMokoena.pdf", delayMs: 2500 },
      { id: "4", isBot: true, type: "success", content: "Letter of Engagement saved to David's SharePoint folder and his record has been updated.", delayMs: 1500 }
    ]
  },

  // Unknown
  {
    id: "unknown-id-verification",
    userTypeId: "unknown",
    name: "ID Verification",
    description: "Matches unrecognised numbers to existing profiles.",
    icon: "ScanFace",
    badge: "AI Routed",
    systemsTouched: ["Dynamics 365"],
    chatSimulation: [
      { id: "1", isBot: true, type: "text", content: "Hi there! Welcome to TTT. I wasn't able to find your number in our system. Could you please provide your ID number so I can look you up?", delayMs: 1000 },
      { id: "2", isBot: false, type: "text", content: "8804125034081", delayMs: 2000 },
      { id: "3", isBot: true, type: "text", content: "Thank you. Let me check that for you...", delayMs: 1500 },
      { id: "4", isBot: true, type: "success", content: "I found your account! Welcome back, Thabo. I've linked your WhatsApp number to your profile.", delayMs: 2000 },
      { id: "5", isBot: true, type: "text", content: "How can I help you today?", delayMs: 800 }
    ]
  },
  {
    id: "unknown-new-lead",
    userTypeId: "unknown",
    name: "New Lead Creation",
    description: "Onboards completely new prospects.",
    icon: "Zap",
    badge: "CRM Write",
    systemsTouched: ["Dynamics 365"],
    chatSimulation: [
      { id: "1", isBot: true, type: "text", content: "I wasn't able to find anyone with that ID number in our system.", delayMs: 1000 },
      { id: "2", isBot: true, type: "text", content: "Not to worry — I've logged your details and one of our consultants will be in touch to help you.", delayMs: 1500 },
      { id: "3", isBot: true, type: "text", content: "Is there a specific service you were interested in?", delayMs: 1000 },
      { id: "4", isBot: true, type: "list", options: ["Insurance", "Tax", "Accounting", "Financial Planning", "Not sure"], delayMs: 600 },
      { id: "5", isBot: false, type: "text", content: "Insurance", delayMs: 1500 },
      { id: "6", isBot: true, type: "success", content: "Thank you. I've noted your interest in insurance. A consultant from our insurance team will contact you within 1 business day.", delayMs: 1500 }
    ]
  }
];
