import type { CommunicationChannel, CommunicationStatus } from "src/types/communication-record";

export const channelOptions: { value: CommunicationChannel; label: string }[] = [
  { value: "email", label: "Email" },
  { value: "sms", label: "SMS" },
  { value: "push", label: "Push" },
];

export const statusOptions: { value: CommunicationStatus; label: string }[] = [
  { value: "pending", label: "Pending" },
  { value: "sent", label: "Sent" },
  { value: "delivered", label: "Delivered" },
  { value: "failed", label: "Failed" },
  { value: "skipped", label: "Skipped" },
];

export const sentThroughOptions = [
  { value: "kolik", label: "Kolik server" },
  { value: "organization", label: "Organization server" },
  { value: "organization_fallback", label: "Kolik (org server failed)" },
];

const lookup = (options: { value: string; label: string }[], value: string | null) =>
  value ? (options.find((option) => option.value === value)?.label ?? value) : "—";

export const channelLabel = (value: string | null) => lookup(channelOptions, value);
export const statusLabel = (value: string | null) => lookup(statusOptions, value);
export const sentThroughLabel = (value: string | null) => lookup(sentThroughOptions, value);

export const typeLabel = (value: string | null) =>
  value ? value.replace(/[-_]/g, " ").replace(/^\w/, (letter) => letter.toUpperCase()) : "—";

export const statusTone = (status: string) =>
  status === "delivered" || status === "sent"
    ? "good"
    : status === "failed"
      ? "bad"
      : status === "pending"
        ? "warning"
        : "neutral";

const parseUtc = (value: string) =>
  new Date(/[zZ]|[+-]\d{2}:?\d{2}$/.test(value) ? value : `${value.replace(" ", "T")}Z`);

export const formatDateTime = (value: string | null | undefined) =>
  value ? parseUtc(value).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" }) : "—";
