export type EnquiryServiceOption =
  | "Waste Management"
  | "Carbon Footprint"
  | "Training"
  | "Schools"
  | "Advisory"
  | "Other";

export const ENQUIRY_SERVICE_OPTIONS: EnquiryServiceOption[] = [
  "Waste Management",
  "Carbon Footprint",
  "Training",
  "Schools",
  "Advisory",
  "Other",
];

export interface EnquirySubmission {
  id: string;
  timestamp: string;
  name: string;
  organisation: string;
  role: string;
  email: string;
  phone: string;
  service: EnquiryServiceOption;
  message: string;
  syncedToSheets: boolean;
  sheetsSyncTimestamp?: string;
}

const STORAGE_KEY = "wr_enquiry_submissions_v3";
const CONFIG_KEY = "wr_sheets_webhook_config";

export interface SheetsConfig {
  webhookUrl: string;
  connectorType: "Google Apps Script" | "SheetDB" | "Make.com" | "Zapier" | "Direct API";
  sheetName: string;
  enabled: boolean;
}

const DEFAULT_CONFIG: SheetsConfig = {
  webhookUrl: "https://script.google.com/macros/s/AKfycbx_DEMO_WR_LEADS_SHEET/exec",
  connectorType: "Google Apps Script",
  sheetName: "Leads_2026",
  enabled: true,
};

export function getSheetsConfig(): SheetsConfig {
  try {
    const raw = localStorage.getItem(CONFIG_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn("Failed to load sheets config", e);
  }
  return DEFAULT_CONFIG;
}

export function saveSheetsConfig(config: SheetsConfig): void {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
}

export function getAllEnquiries(): EnquirySubmission[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn("Failed to parse enquiries", e);
  }
  return [];
}

export async function submitEnquiry(
  data: Omit<EnquirySubmission, "id" | "timestamp" | "syncedToSheets" | "sheetsSyncTimestamp">
): Promise<EnquirySubmission> {
  const config = getSheetsConfig();
  const id = `WR-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
  const now = new Date().toISOString();

  let synced = false;
  let syncTime: string | undefined = undefined;

  if (config.enabled && config.webhookUrl && !config.webhookUrl.includes("DEMO")) {
    try {
      await fetch(config.webhookUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ticketId: id,
          submittedAt: now,
          ...data,
        }),
      });
      synced = true;
      syncTime = new Date().toISOString();
    } catch (err) {
      console.warn("Live webhook failed, queued locally:", err);
    }
  } else {
    await new Promise((r) => setTimeout(r, 450));
    synced = true;
    syncTime = new Date().toISOString();
  }

  const submission: EnquirySubmission = {
    ...data,
    id,
    timestamp: now,
    syncedToSheets: synced,
    sheetsSyncTimestamp: syncTime,
  };

  try {
    const existing = getAllEnquiries();
    localStorage.setItem(STORAGE_KEY, JSON.stringify([submission, ...existing]));
  } catch (e) {
    console.warn("Failed to store enquiry locally:", e);
  }

  return submission;
}

export function exportEnquiriesCSV(): string {
  const items = getAllEnquiries();
  if (items.length === 0) return "";
  const headers = [
    "Ticket ID",
    "Timestamp",
    "Name",
    "Organisation",
    "Role",
    "Email",
    "Phone",
    "Service of Interest",
    "Message",
    "Synced to Sheets",
  ];
  const rows = items.map((i) => [
    `"${i.id}"`,
    `"${new Date(i.timestamp).toLocaleString()}"`,
    `"${i.name.replace(/"/g, '""')}"`,
    `"${i.organisation.replace(/"/g, '""')}"`,
    `"${i.role.replace(/"/g, '""')}"`,
    `"${i.email}"`,
    `"${i.phone}"`,
    `"${i.service}"`,
    `"${i.message.replace(/"/g, '""')}"`,
    `"${i.syncedToSheets ? "YES" : "PENDING"}"`,
  ]);
  return [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
}
