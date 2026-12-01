import dayjs from "dayjs";
import type { SeverityPillColor } from "src/components/kolik/severity-pill";
import type { Announcement, AnnouncementSeverity } from "src/types/announcement";

export const severityOptions: {
  value: AnnouncementSeverity;
  label: string;
  color: "info" | "warning" | "error";
}[] = [
  { value: "info", label: "Info", color: "info" },
  { value: "warning", label: "Warning", color: "warning" },
  { value: "critical", label: "Critical", color: "error" },
];

export const severityColor = (severity: AnnouncementSeverity) =>
  severityOptions.find((option) => option.value === severity)?.color ?? "info";

export const formatDateTime = (value: string | null) =>
  value ? dayjs(value).format("D MMM YYYY, HH:mm") : null;

type Status = { label: string; color: SeverityPillColor };

export const announcementStatus = (announcement: Announcement, now = dayjs()): Status => {
  if (announcement.endsAt && !dayjs(announcement.endsAt).isAfter(now))
    return { label: "Ended", color: "secondary" };
  if (announcement.startsAt && dayjs(announcement.startsAt).isAfter(now))
    return { label: "Scheduled", color: "info" };
  return { label: "Live", color: "success" };
};

export const windowLabel = ({ startsAt, endsAt }: Announcement) => {
  const start = formatDateTime(startsAt);
  const end = formatDateTime(endsAt);
  if (start && end) return `${start} – ${end}`;
  if (start) return `From ${start}`;
  if (end) return `Until ${end}`;
  return "Until removed";
};

export const audienceLabel = (announcement: Announcement) => {
  if (announcement.audience === "all") return "All organizations";
  const count = announcement.organizations.length;
  return count === 1 ? announcement.organizations[0].organizationName : `${count} organizations`;
};
