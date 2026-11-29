import { announcements } from "src/constants/endpoints";
import { API_BASE_URL } from "src/constants/api";
import http from "src/utils/http";
import type { Announcement, AnnouncementInput } from "src/types/announcement";

const putAnnouncement = (announcementId: number, body: AnnouncementInput) =>
  http.put<{ announcement: Announcement }>(
    `${API_BASE_URL}${announcements.putAnnouncement(announcementId)}`,
    body,
  );

export default putAnnouncement;
