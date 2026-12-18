import React, { useState } from "react";
import { Check, Download, Settings, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ENQUIRY_SERVICE_OPTIONS,
  EnquiryServiceOption,
  EnquirySubmission,
  SheetsConfig,
  exportEnquiriesCSV,
  getAllEnquiries,
  getSheetsConfig,
  saveSheetsConfig,
  submitEnquiry,
} from "@/lib/enquiryService";

interface EnquiryFormProps {
  initialService?: EnquiryServiceOption;
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  initialService = "Waste Management",
}) => {
  const [formData, setFormData] = useState({
    name: "",
    organisation: "",
    role: "",
    email: "",
    phone: "",
    service: initialService as EnquiryServiceOption,
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastSubmitted, setLastSubmitted] = useState<EnquirySubmission | null>(null);
  const [showWebhookModal, setShowWebhookModal] = useState(false);
  const [sheetsConfig, setSheetsConfig] = useState<SheetsConfig>(getSheetsConfig());
  const [savedCount, setSavedCount] = useState<number>(getAllEnquiries().length);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setError("Please complete Name, Email, and Phone before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const submission = await submitEnquiry(formData);
      setLastSubmitted(submission);
      setSavedCount((c) => c + 1);
      setFormData({
        name: "",
        organisation: "",
        role: "",
        email: "",
        phone: "",
        service: initialService,
        message: "",
      });
    } catch {
      setError("Could not record your enquiry. Please email shahnawaz@wasterecyclist.com directly.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleExportCSV = () => {
    const csv = exportEnquiriesCSV();
    if (!csv) return;
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `waste-recyclist-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    saveSheetsConfig(sheetsConfig);
    setShowWebhookModal(false);
  };

  const inputClass =
    "w-full h-11 px-3.5 bg-paper-light border border-rule rounded-[3px] text-sm font-sans text-charcoal placeholder:text-charcoal-soft/70 focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest transition-colors";

  const labelClass =
    "block text-xs font-sans font-semibold uppercase tracking-wider text-charcoal-muted mb-1.5";

  return (
    <div className="bg-paper-light border border-rule rounded-[4px] p-6 sm:p-10">
      <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 mb-6 border-b border-rule">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
            Enquiry Form
          </h2>
          <p className="font-serif italic text-sm text-charcoal-muted mt-1">
            Tell us about your site, footprint target, or training programme.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs text-charcoal-soft">
          {savedCount > 0 && (
            <button
              type="button"
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1 hover:text-forest underline underline-offset-4"
            >
              <Download className="w-3.5 h-3.5" />
              CSV ({savedCount})
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowWebhookModal(true)}
            className="inline-flex items-center gap-1 hover:text-forest underline underline-offset-4"
          >
            <Settings className="w-3.5 h-3.5" />
            Sheets bridge
          </button>
        </div>
      </div>

      {lastSubmitted && (
        <div className="mb-6 p-4 bg-forest-tint border border-forest/30 rounded-[3px] flex items-start gap-3">
          <Check className="w-5 h-5 text-forest shrink-0 mt-0.5" />
          <div className="text-sm text-charcoal space-y-1">
            <p className="font-medium">
              Enquiry recorded — Reference{" "}
              <span className="font-semibold text-terracotta">{lastSubmitted.id}</span>
            </p>
            <p className="text-charcoal-muted text-xs">
              Tagged under <strong>{lastSubmitted.service}</strong> for {lastSubmitted.name}. Our team will follow up at {lastSubmitted.email}.
            </p>
          </div>
        </div>
      )}

      {error && (
        <div className="mb-6 p-3.5 bg-terracotta-tint border border-terracotta/40 rounded-[3px] text-sm text-terracotta-dark">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="enq-name" className={labelClass}>
              Name *
            </label>
            <input
              id="enq-name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Your full name"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="enq-org" className={labelClass}>
              Organisation
            </label>
            <input
              id="enq-org"
              type="text"
              value={formData.organisation}
              onChange={(e) => setFormData({ ...formData, organisation: e.target.value })}
              placeholder="Company, RWA, hotel, school or NGO"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="enq-role" className={labelClass}>
              Role
            </label>
            <input
              id="enq-role"
              type="text"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              placeholder="Designation or committee role"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="enq-email" className={labelClass}>
              Email *
            </label>
            <input
              id="enq-email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="name@organisation.com"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="enq-phone" className={labelClass}>
              Phone *
            </label>
            <input
              id="enq-phone"
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+91 XXXXX XXXXX"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="enq-service" className={labelClass}>
              Service of interest *
            </label>
            <select
              id="enq-service"
              value={formData.service}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  service: e.target.value as EnquiryServiceOption,
                })
              }
              className={inputClass}
            >
              {ENQUIRY_SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="enq-message" className={labelClass}>
            Message
          </label>
          <textarea
            id="enq-message"
            rows={4}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Share site location, approximate monthly waste volume, carbon audit scope, or timeline."
            className="w-full p-3.5 bg-paper-light border border-rule rounded-[3px] text-sm font-sans text-charcoal placeholder:text-charcoal-soft/70 focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest transition-colors"
          />
        </div>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-charcoal-soft">
            Responses typically within two business days.
          </p>
          <Button type="submit" disabled={submitting} size="lg" variant="default">
            {submitting ? "Sending…" : "Submit enquiry"}
          </Button>
        </div>
      </form>

      {/* Sheets webhook configuration modal */}
      {showWebhookModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Google Sheets webhook settings"
          className="fixed inset-0 z-50 bg-charcoal/50 flex items-center justify-center p-4"
        >
          <form
            onSubmit={handleSaveConfig}
            className="bg-paper-light border border-rule rounded-[4px] max-w-md w-full p-6 space-y-5"
          >
            <div className="flex items-center justify-between pb-3 border-b border-rule">
              <h3 className="font-serif text-xl text-charcoal">
                Google Sheets Webhook Bridge
              </h3>
              <button
                type="button"
                onClick={() => setShowWebhookModal(false)}
                className="text-charcoal-soft hover:text-charcoal"
                aria-label="Close settings"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-charcoal-muted leading-relaxed">
              Connect a Google Apps Script web app URL, SheetDB, Make.com, or Zapier catch hook to forward submissions directly to a Google Sheet.
            </p>

            <div>
              <label className={labelClass}>Webhook URL</label>
              <input
                type="url"
                value={sheetsConfig.webhookUrl}
                onChange={(e) =>
                  setSheetsConfig({ ...sheetsConfig, webhookUrl: e.target.value })
                }
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>Connector</label>
                <select
                  value={sheetsConfig.connectorType}
                  onChange={(e) =>
                    setSheetsConfig({
                      ...sheetsConfig,
                      connectorType: e.target.value as SheetsConfig["connectorType"],
                    })
                  }
                  className={inputClass}
                >
                  <option value="Google Apps Script">Google Apps Script</option>
                  <option value="SheetDB">SheetDB</option>
                  <option value="Make.com">Make.com</option>
                  <option value="Zapier">Zapier</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Sheet tab</label>
                <input
                  type="text"
                  value={sheetsConfig.sheetName}
                  onChange={(e) =>
                    setSheetsConfig({ ...sheetsConfig, sheetName: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-rule">
              <Button
                type="button"
                variant="outlineCharcoal"
                size="sm"
                onClick={() => setShowWebhookModal(false)}
              >
                Cancel
              </Button>
              <Button type="submit" size="sm" variant="default">
                Save
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
