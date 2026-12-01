import { announcements } from "src/constants/endpoints";
import { API_BASE_URL } from "src/constants/api";
import http from "src/utils/http";

const deleteAnnouncement = (announcementId: number) =>
  http.delete(`${API_BASE_URL}${announcements.deleteAnnouncement(announcementId)}`);

export default deleteAnnouncement;
