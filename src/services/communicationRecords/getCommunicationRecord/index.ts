import { communicationRecords } from "src/constants/endpoints";
import { API_BASE_URL } from "src/constants/api";
import http from "src/utils/http";
import type { CommunicationRecord } from "src/types/communication-record";

const getCommunicationRecord = (recordKey: string) =>
  http.get<{ record: CommunicationRecord }>(`${API_BASE_URL}${communicationRecords.getRecord(recordKey)}`);

export default getCommunicationRecord;
