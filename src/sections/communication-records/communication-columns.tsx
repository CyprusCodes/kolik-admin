import { IconButton, Link, Tooltip, Typography } from "@mui/material";
import Clipped from "./clipped-text";
import { OpenInNew as OpenInNewIcon } from "@mui/icons-material";
import type { Col } from "@xest-ui/data-table";
import StatusChip from "src/components/list/status-chip";
import type { CommunicationRecordRow } from "src/types/communication-record";
import {
  channelLabel,
  channelOptions,
  formatDateTime,
  sentThroughLabel,
  sentThroughOptions,
  statusLabel,
  statusOptions,
  statusTone,
  typeLabel,
} from "./labels";

const nowrap = { whiteSpace: "nowrap" } as const;

export const communicationColumns = (
  onOpen: (row: CommunicationRecordRow) => void,
): Col<CommunicationRecordRow>[] => [
  {
    title: "Date sent",
    dataIndex: "created_at",
    filterType: { dbCol: "communication_records.created_at", type: "date" },
    render: (row) => (
      <Link component="button" variant="body2" sx={nowrap} onClick={() => onOpen(row)}>
        {formatDateTime(row.sent_at ?? row.created_at)}
      </Link>
    ),
  },
  {
    title: "Organization",
    dataIndex: "organization_name",
    filterType: { dbCol: "organizations.organization_name", type: "string" },
    render: (row) => <Clipped text={row.organization_name} width={180} />,
  },
  {
    title: "Channel",
    dataIndex: "channel",
    filterType: { dbCol: "communication_records.channel", type: "options", options: channelOptions },
    render: (row) => channelLabel(row.channel),
  },
  {
    title: "Recipient",
    dataIndex: "recipient",
    filterType: { dbCol: "communication_records.recipient", type: "string" },
    render: (row) => <Clipped text={row.recipient} width={220} />,
  },
  {
    title: "Linked employee/user",
    dataIndex: "linked_name",
    filterType: { dbCol: "linked_users.first_name", type: "string" },
    render: (row) => <Clipped text={row.linked_name} width={180} />,
  },
  {
    title: "Type",
    dataIndex: "type",
    filterType: { dbCol: "communication_records.type", type: "string" },
    render: (row) => <Clipped text={typeLabel(row.type)} width={200} />,
  },
  {
    title: "Subject / first line",
    dataIndex: "subject",
    filterType: { dbCol: "communication_records.subject", type: "string" },
    render: (row) => <Clipped text={row.subject} width={260} />,
  },
  {
    title: "Status",
    dataIndex: "status",
    filterType: { dbCol: "communication_records.status", type: "options", options: statusOptions },
    render: (row) => <StatusChip tone={statusTone(row.status)} label={statusLabel(row.status)} />,
  },
  {
    title: "Reason",
    dataIndex: "reason",
    filterType: { dbCol: "communication_records.reason", type: "string" },
    render: (row) => <Clipped text={row.reason} width={220} />,
  },
  {
    title: "Sent through",
    dataIndex: "sent_through",
    filterType: { dbCol: "communication_records.sent_through", type: "options", options: sentThroughOptions },
    render: (row) => (
      <Typography variant="body2" sx={nowrap}>
        {row.sent_through ? sentThroughLabel(row.sent_through) : "—"}
      </Typography>
    ),
  },
  {
    title: "Attempts",
    dataIndex: "attempts",
    filterType: { dbCol: "communication_records.attempts", type: "number" },
  },
  {
    title: "Details",
    key: "actions",
    fixed: "right",
    render: (row) => (
      <Tooltip title="View details">
        <IconButton size="small" onClick={() => onOpen(row)}>
          <OpenInNewIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    ),
  },
];
