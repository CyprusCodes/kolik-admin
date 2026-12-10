import { communicationRecords } from "src/constants/endpoints";
import { API_BASE_URL } from "src/constants/api";
import http from "src/utils/http";
import type { CommunicationType } from "src/types/communication-record";

const getCommunicationTypes = () =>
  http.get<{ types: CommunicationType[] }>(`${API_BASE_URL}${communicationRecords.getTypes()}`);

export default getCommunicationTypes;
