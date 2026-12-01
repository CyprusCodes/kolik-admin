import { announcements } from "src/constants/endpoints";
import { API_BASE_URL } from "src/constants/api";
import http from "src/utils/http";
import type { Announcement } from "src/types/announcement";

const getAnnouncements = () =>
  http.get<{ announcements: Announcement[] }>(`${API_BASE_URL}${announcements.getAnnouncements()}`);

export default getAnnouncements;
