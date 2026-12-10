import { KOLIK_APP_URL } from "src/constants/api";
import { paths } from "src/paths";

export interface RelatedRecordLink {
  label: string;
  href: string;
  external: boolean;
}

const relatedLabels: Record<string, string> = {
  leave_request: "Leave request",
  meeting_room_request: "Meeting room request",
  inventory_request: "Inventory request",
  support_ticket: "Support ticket",
  platform_bug: "Platform bug",
  performance_evaluation: "Performance evaluation",
  performance_report: "Performance cycle",
  assessment_invite: "Assessment invite",
  assessment_attempt: "Assessment attempt",
  recruitment_application: "Job application",
  ai_interview: "AI interview",
  payroll_group: "Payroll group",
  vehicle: "Vehicle",
  vehicle_reservation: "Vehicle reservation",
  employee: "Employee",
  employee_document: "Employee document",
  employee_contract: "Employee contract",
  contract: "Contract",
  lms_assignment: "Training assignment",
  user: "User",
  organization: "Organization",
  organization_invitation: "Invitation",
  broadcast: "Broadcast",
};

const appPaths: Record<string, (id: string) => string> = {
  leave_request: (id) => `/dashboard/leaves?requestId=${id}`,
  meeting_room_request: () => "/dashboard/meetings-room",
  inventory_request: () => "/dashboard/inventory/requests",
  support_ticket: () => "/dashboard/support-tickets",
  performance_report: (id) => `/dashboard/performance/cycles/${id}`,
  recruitment_application: (id) => `/dashboard/recruitment/applications/${id}`,
  payroll_group: (id) => `/dashboard/payroll/${id}`,
  vehicle: (id) => `/dashboard/fleet/${id}`,
  vehicle_reservation: () => "/dashboard/fleet/reservations",
  employee: (id) => `/dashboard/employees/${id}`,
  contract: (id) => `/dashboard/contracts/${id}`,
  broadcast: (id) => `/dashboard/broadcast/${id}`,
};

export const relatedTypeLabel = (relatedType: string | null) =>
  relatedType ? (relatedLabels[relatedType] ?? relatedType.replace(/_/g, " ")) : null;

export const relatedRecordLink = (
  relatedType: string | null,
  relatedId: string | null,
): RelatedRecordLink | null => {
  if (!relatedType || !relatedId) {
    return null;
  }
  const label = `${relatedTypeLabel(relatedType)} #${relatedId}`;
  if (relatedType === "organization") {
    return { label, href: paths.organizations.detail(relatedId), external: false };
  }
  if (relatedType === "user") {
    return { label, href: paths.users.detail(relatedId), external: false };
  }
  const appPath = appPaths[relatedType];
  return appPath ? { label, href: `${KOLIK_APP_URL}${appPath(relatedId)}`, external: true } : null;
};
