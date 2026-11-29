import {
  Box,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import { Campaign as CampaignIcon, DeleteOutline as DeleteIcon, Edit as EditIcon } from "@mui/icons-material";
import { AppCardEmptyState } from "src/components/kolik/app-card";
import { SeverityPill } from "src/components/kolik/severity-pill";
import RowActionsMenu from "src/components/paginated-table/row-actions-menu";
import type { Announcement } from "src/types/announcement";
import { announcementStatus, audienceLabel, windowLabel } from "./announcement-meta";
import BannerPreview from "./banner-preview";

interface AnnouncementsTableProps {
  announcements: Announcement[];
  isLoading: boolean;
  onEdit: (announcement: Announcement) => void;
  onDelete: (announcement: Announcement) => void;
}

const AnnouncementsTable = ({ announcements, isLoading, onEdit, onDelete }: AnnouncementsTableProps) => {
  if (isLoading) {
    return (
      <Box sx={{ p: 3 }}>
        {[0, 1, 2].map((key) => (
          <Skeleton key={key} height={48} />
        ))}
      </Box>
    );
  }

  if (!announcements.length) {
    return <AppCardEmptyState icon={<CampaignIcon />} title="No announcements yet" />;
  }

  return (
    <Box sx={{ overflowX: "auto" }}>
      <Table sx={{ minWidth: 900 }}>
        <TableHead>
          <TableRow>
            <TableCell sx={{ width: "40%" }}>Banner</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Shown to</TableCell>
            <TableCell>When</TableCell>
            <TableCell align="right" />
          </TableRow>
        </TableHead>
        <TableBody>
          {announcements.map((announcement) => {
            const status = announcementStatus(announcement);
            const names = announcement.organizations
              .map((organization) => organization.organizationName)
              .join(", ");
            return (
              <TableRow key={announcement.announcementId} hover>
                <TableCell sx={{ maxWidth: 420 }}>
                  <Tooltip title={announcement.message} placement="bottom-start">
                    <Box>
                      <BannerPreview
                        compact
                        message={announcement.message}
                        severity={announcement.severity}
                        linkLabel={announcement.linkLabel}
                        linkUrl={announcement.linkUrl}
                        isDismissible={announcement.isDismissible}
                      />
                    </Box>
                  </Tooltip>
                </TableCell>
                <TableCell>
                  <SeverityPill color={status.color}>{status.label}</SeverityPill>
                </TableCell>
                <TableCell>
                  <Tooltip title={announcement.audience === "organizations" ? names : ""}>
                    <Typography variant="body2" noWrap>
                      {audienceLabel(announcement)}
                    </Typography>
                  </Tooltip>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">{windowLabel(announcement)}</Typography>
                </TableCell>
                <TableCell align="right">
                  <RowActionsMenu
                    items={[
                      {
                        key: "edit",
                        label: "Edit",
                        icon: <EditIcon fontSize="small" />,
                        onClick: () => onEdit(announcement),
                      },
                      {
                        key: "delete",
                        label: "Delete",
                        icon: <DeleteIcon fontSize="small" />,
                        danger: true,
                        onClick: () => onDelete(announcement),
                      },
                    ]}
                  />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </Box>
  );
};

export default AnnouncementsTable;
