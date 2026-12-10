import { communicationRecords } from "src/constants/endpoints";
import { API_BASE_URL } from "src/constants/api";
import http from "src/utils/http";

const getCommunicationRecordsPaginated = (queryParams?: string) => {
  const qs = queryParams ? `?${queryParams}` : "";
  return http.get(`${API_BASE_URL}${communicationRecords.getRecordsPaginated()}${qs}`);
};

export default getCommunicationRecordsPaginated;
