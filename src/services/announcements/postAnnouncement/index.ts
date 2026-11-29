import { announcements } from "src/constants/endpoints";
import { API_BASE_URL } from "src/constants/api";
import http from "src/utils/http";
import type { Announcement, AnnouncementInput } from "src/types/announcement";

const postAnnouncement = (body: AnnouncementInput) =>
  http.post<{ announcement: Announcement }>(`${API_BASE_URL}${announcements.postAnnouncement()}`, body);

export default postAnnouncement;
