import { channelLabel, formatDateTime, sentThroughLabel, statusLabel, typeLabel } from "./labels";

const headers: Record<string, string> = {
  created_at: "Date sent",
  organization_name: "Organization",
  channel: "Channel",
  recipient: "Recipient",
  linked_name: "Linked employee/user",
  type: "Type",
  subject: "Subject / first line",
  status: "Status",
  reason: "Reason",
  sent_through: "Sent through",
  attempts: "Attempts",
};

const formatters: Record<string, (value: unknown, record: Record<string, unknown>) => string> = {
  created_at: (_, record) => formatDateTime((record.sent_at ?? record.created_at) as string),
  channel: (value) => channelLabel(value as string),
  status: (value) => statusLabel(value as string),
  type: (value) => typeLabel(value as string),
  sent_through: (value) => (value ? sentThroughLabel(value as string) : "-"),
};

export const communicationExportConfig = {
  preSelectedCols: "all" as const,
  cellRenderer: (params: { column: string; value: unknown; record: Record<string, unknown> }) => {
    const formatter = formatters[params.column];
    if (formatter) {
      return { style: { text: formatter(params.value, params.record) } };
    }
    return {
      style: { text: params.value === null || params.value === undefined ? "-" : String(params.value) },
    };
  },
  headerStyles: () => ({
    textColor: "#FFFFFF" as const,
    bgColor: "#6941C6" as const,
    fontSize: 14,
    colHeadersMap: headers,
  }),
};
