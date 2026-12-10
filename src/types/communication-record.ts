export type CommunicationChannel = "email" | "sms" | "push";

export type CommunicationStatus = "pending" | "sent" | "delivered" | "failed" | "skipped";

export interface CommunicationRecordRow {
  record_key: string;
  channel: CommunicationChannel;
  source: string;
  organization_id: number | null;
  organization_name: string | null;
  recipient: string | null;
  user_id: number | null;
  employee_id: number | null;
  linked_name: string | null;
  type: string;
  subject: string | null;
  status: CommunicationStatus;
  reason: string | null;
  sent_through: string | null;
  attempts: number;
  related_type: string | null;
  related_id: string | null;
  created_at: string;
  sent_at: string | null;
  delivered_at: string | null;
}

export interface CommunicationRecord {
  recordKey: string;
  channel: CommunicationChannel;
  source: string;
  sourceId: number;
  organizationId: number | null;
  organizationName: string | null;
  recipient: string | null;
  toEmails: string | null;
  bccEmails: string | null;
  skippedEmails: string | null;
  userId: number | null;
  employeeId: number | null;
  linkedName: string | null;
  linkedEmail: string | null;
  type: string;
  subject: string | null;
  message: string | null;
  status: CommunicationStatus;
  reason: string | null;
  sentThrough: string | null;
  attempts: number;
  relatedType: string | null;
  relatedId: string | null;
  language: string | null;
  provider: string | null;
  segments: number | null;
  providerMessageId: string | null;
  createdAt: string;
  sentAt: string | null;
  deliveredAt: string | null;
}

export interface CommunicationType {
  channel: CommunicationChannel;
  type: string;
}
