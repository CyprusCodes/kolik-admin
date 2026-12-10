import { useCallback, useMemo } from "react";
import { Stack } from "@mui/material";
import { useSearchParams } from "react-router-dom";
import SearchField from "src/components/fields/search-field";
import { PageHeader } from "src/components/kolik/page-header";
import ListCard from "src/components/list/list-card";
import PlatformXestTable from "src/components/paginated-table/platform-xest-table";
import getCommunicationRecordsPaginated from "src/services/communicationRecords/getCommunicationRecordsPaginated";
import { communicationColumns } from "src/sections/communication-records/communication-columns";
import { communicationExportConfig } from "src/sections/communication-records/communication-export-config";
import CommunicationFilters from "src/sections/communication-records/communication-filters";
import CommunicationRecordModal from "src/sections/communication-records/communication-record-modal";
import { useCommunicationFilters } from "src/sections/communication-records/use-communication-filters";
import type { CommunicationRecordRow } from "src/types/communication-record";

const CommunicationRecordsPage = () => {
  const filters = useCommunicationFilters();
  const [searchParams, setSearchParams] = useSearchParams();
  const openRecord = searchParams.get("record");

  const setOpenRecord = useCallback(
    (recordKey: string | null) =>
      setSearchParams((current) => {
        const next = new URLSearchParams(current);
        if (recordKey) {
          next.set("record", recordKey);
        } else {
          next.delete("record");
        }
        return next;
      }),
    [setSearchParams],
  );

  const columns = useMemo(
    () => communicationColumns((row) => setOpenRecord(row.record_key)),
    [setOpenRecord],
  );

  return (
    <Stack spacing={3}>
      <PageHeader title="Communication records" />
      <ListCard
        search={
          <SearchField
            value={filters.search}
            onChange={filters.setSearch}
            placeholder="Search by recipient or employee name"
          />
        }
        filters={<CommunicationFilters filters={filters} />}
      >
        <PlatformXestTable<CommunicationRecordRow>
          tableId="communication-records"
          columns={columns}
          fetchPage={getCommunicationRecordsPaginated}
          rowKey={(row) => row.record_key}
          extraFilters={filters.filters}
          exportConfig={communicationExportConfig}
          initialSortCriteria="-communication_records.created_at,-communication_records.record_key"
        />
      </ListCard>
      <CommunicationRecordModal recordKey={openRecord} onClose={() => setOpenRecord(null)} />
    </Stack>
  );
};

export default CommunicationRecordsPage;
