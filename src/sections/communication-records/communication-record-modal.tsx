import { CircularProgress, Grid, Link, Stack, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { Link as RouterLink } from "react-router-dom";
import { AppModal } from "src/components/kolik/app-modal";
import { PropertyListItem } from "src/components/kolik/property-list-item";
import StatusChip from "src/components/list/status-chip";
import getCommunicationRecord from "src/services/communicationRecords/getCommunicationRecord";
import { paths } from "src/paths";
import type { CommunicationRecord } from "src/types/communication-record";
import { channelLabel, formatDateTime, sentThroughLabel, statusLabel, statusTone, typeLabel } from "./labels";
import { relatedRecordLink, relatedTypeLabel } from "./related-record";

const text = (value: string | number | null | undefined) =>
  value === null || value === undefined || value === "" ? "—" : String(value);

const Field = ({ label, value, children }: { label: string; value?: string; children?: React.ReactNode }) => (
  <Grid item xs={12} sm={6}>
    <PropertyListItem disableGutters label={label} value={value}>
      {children}
    </PropertyListItem>
  </Grid>
);

const RelatedRecord = ({ record }: { record: CommunicationRecord }) => {
  const link = relatedRecordLink(record.relatedType, record.relatedId);
  if (!link) {
    return (
      <Typography variant="body2" color="text.secondary">
        {record.relatedType ? `${relatedTypeLabel(record.relatedType)} #${text(record.relatedId)}` : "—"}
      </Typography>
    );
  }
  return link.external ? (
    <Link variant="body2" href={link.href} target="_blank" rel="noreferrer">
      {link.label}
    </Link>
  ) : (
    <Link variant="body2" component={RouterLink} to={link.href}>
      {link.label}
    </Link>
  );
};

const RecordFields = ({ record }: { record: CommunicationRecord }) => (
  <Grid container columnSpacing={3}>
    <Field label="Status">
      <StatusChip tone={statusTone(record.status)} label={statusLabel(record.status)} />
    </Field>
    <Field label="Channel" value={channelLabel(record.channel)} />
    <Field label="Organization">
      {record.organizationId ? (
        <Link variant="body2" component={RouterLink} to={paths.organizations.detail(record.organizationId)}>
          {text(record.organizationName)}
        </Link>
      ) : (
        <Typography variant="body2" color="text.secondary">
          No organization
        </Typography>
      )}
    </Field>
    <Field label="Linked employee/user">
      {record.userId ? (
        <Link variant="body2" component={RouterLink} to={paths.users.detail(record.userId)}>
          {text(record.linkedName ?? record.linkedEmail)}
        </Link>
      ) : (
        <Typography variant="body2" color="text.secondary">
          —
        </Typography>
      )}
    </Field>
    <Field label="Recipient" value={text(record.recipient)} />
    <Field label="Type" value={typeLabel(record.type)} />
    {record.channel === "email" && (
      <>
        <Field label="To" value={text(record.toEmails)} />
        <Field label="BCC" value={text(record.bccEmails)} />
        <Field label="Skipped recipients" value={text(record.skippedEmails)} />
        <Field label="Language" value={text(record.language)} />
      </>
    )}
    <Field
      label={record.channel === "sms" ? "Message" : "Subject / first line"}
      value={text(record.message ?? record.subject)}
    />
    <Field label="Reason" value={text(record.reason)} />
    <Field label="Sent through" value={record.sentThrough ? sentThroughLabel(record.sentThrough) : "—"} />
    <Field label="Attempts" value={text(record.attempts)} />
    {record.channel !== "email" && (
      <>
        <Field label="Provider" value={text(record.provider)} />
        <Field label="Segments" value={text(record.segments)} />
      </>
    )}
    <Field label="Provider message ID" value={text(record.providerMessageId)} />
    <Field label="Related record">
      <RelatedRecord record={record} />
    </Field>
    <Field label="Created" value={formatDateTime(record.createdAt)} />
    <Field label="Sent" value={formatDateTime(record.sentAt)} />
    {record.channel !== "email" && <Field label="Delivered" value={formatDateTime(record.deliveredAt)} />}
    <Field label="Record" value={`${record.source} #${record.sourceId}`} />
  </Grid>
);

const CommunicationRecordModal = ({
  recordKey,
  onClose,
}: {
  recordKey: string | null;
  onClose: () => void;
}) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["communication-records", recordKey],
    queryFn: () => getCommunicationRecord(recordKey as string).then((response) => response.data.record),
    enabled: Boolean(recordKey),
  });

  return (
    <AppModal open={Boolean(recordKey)} onClose={onClose} title="Communication record" maxWidth="md">
      {isLoading && (
        <Stack alignItems="center" sx={{ py: 4 }}>
          <CircularProgress size={28} />
        </Stack>
      )}
      {isError && (
        <Typography variant="body2" color="error">
          This record could not be loaded.
        </Typography>
      )}
      {data && <RecordFields record={data} />}
    </AppModal>
  );
};

export default CommunicationRecordModal;
