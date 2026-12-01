export type AnnouncementSeverity = "info" | "warning" | "critical";

export type AnnouncementAudience = "all" | "organizations";

export interface AnnouncementOrganization {
  organizationId: number;
  organizationName: string;
}

export interface Announcement {
  announcementId: number;
  message: string;
  severity: AnnouncementSeverity;
  audience: AnnouncementAudience;
  linkLabel: string | null;
  linkUrl: string | null;
  isDismissible: boolean;
  startsAt: string | null;
  endsAt: string | null;
  createdAt: string;
  updatedAt: string;
  organizations: AnnouncementOrganization[];
}

export interface AnnouncementInput {
  message: string;
  severity: AnnouncementSeverity;
  audience: AnnouncementAudience;
  organizationIds: number[];
  linkLabel: string | null;
  linkUrl: string | null;
  isDismissible: boolean;
  startsAt: string | null;
  endsAt: string | null;
}
