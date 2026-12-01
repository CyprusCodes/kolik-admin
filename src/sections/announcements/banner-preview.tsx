import { Box, IconButton, Link, Stack, Typography } from "@mui/material";
import { Campaign as CampaignIcon, Close as CloseIcon } from "@mui/icons-material";
import type { AnnouncementSeverity } from "src/types/announcement";
import { severityColor } from "./announcement-meta";

interface BannerPreviewProps {
  message: string;
  severity: AnnouncementSeverity;
  linkLabel?: string | null;
  linkUrl?: string | null;
  isDismissible?: boolean;
  compact?: boolean;
}

const BannerPreview = ({
  message,
  severity,
  linkLabel,
  linkUrl,
  isDismissible,
  compact,
}: BannerPreviewProps) => {
  const color = severityColor(severity);

  return (
    <Stack
      direction="row"
      alignItems="center"
      spacing={1.5}
      sx={{
        px: 2,
        py: compact ? 0.75 : 1,
        borderRadius: 1,
        bgcolor: `${color}.main`,
        color: `${color}.contrastText`,
        minWidth: 0,
      }}
    >
      <CampaignIcon fontSize="small" sx={{ flexShrink: 0 }} />
      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Typography variant="body2" fontWeight={500} noWrap={compact}>
          {message || "Your message appears here"}
          {linkLabel && linkUrl && (
            <Link
              href={linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              color="inherit"
              underline="always"
              sx={{ ml: 1, fontWeight: 600 }}
            >
              {linkLabel}
            </Link>
          )}
        </Typography>
      </Box>
      {isDismissible && (
        <IconButton size="small" color="inherit" aria-label="Dismiss" tabIndex={-1} sx={{ flexShrink: 0 }}>
          <CloseIcon fontSize="small" />
        </IconButton>
      )}
    </Stack>
  );
};

export default BannerPreview;
