import {
  Button,
  FormControlLabel,
  Grid,
  MenuItem,
  Stack,
  Switch,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { AppModal } from "src/components/kolik/app-modal";
import type { Announcement, AnnouncementInput } from "src/types/announcement";
import { severityOptions } from "./announcement-meta";
import BannerPreview from "./banner-preview";
import OrganizationPicker from "./organization-picker";
import ScheduleFields from "./schedule-fields";
import { useAnnouncementForm } from "./use-announcement-form";

interface AnnouncementModalProps {
  open: boolean;
  announcement: Announcement | null;
  saving: boolean;
  onClose: () => void;
  onSave: (values: AnnouncementInput) => void;
}

const AnnouncementModal = ({ open, announcement, saving, onClose, onSave }: AnnouncementModalProps) => {
  const formik = useAnnouncementForm(announcement, onSave);
  const { values, touched, errors } = formik;
  const fieldError = (name: "message" | "linkLabel" | "linkUrl") =>
    touched[name] && errors[name] ? errors[name] : undefined;
  const organizationsError =
    touched.organizations && typeof errors.organizations === "string" ? errors.organizations : undefined;

  return (
    <AppModal
      open={open}
      onClose={onClose}
      title={announcement ? "Edit announcement" : "New announcement"}
      info="A banner shown above the top bar in Kolik for the organizations you choose."
      maxWidth="md"
      actions={
        <>
          <Button color="inherit" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={() => formik.handleSubmit()}
            disabled={saving || (Boolean(announcement) && !formik.dirty)}
          >
            {announcement ? "Save changes" : "Publish"}
          </Button>
        </>
      }
    >
      <Stack spacing={3} sx={{ pt: 1 }}>
        <BannerPreview
          message={values.message}
          severity={values.severity}
          linkLabel={values.linkLabel}
          linkUrl={values.linkUrl}
          isDismissible={values.isDismissible}
        />
        <TextField
          variant="outlined"
          label="Message"
          multiline
          minRows={2}
          fullWidth
          required
          {...formik.getFieldProps("message")}
          error={Boolean(fieldError("message"))}
          helperText={fieldError("message")}
        />
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              variant="outlined"
              select
              label="Severity"
              fullWidth
              {...formik.getFieldProps("severity")}
            >
              {severityOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControlLabel
              sx={{ height: "100%", ml: 0 }}
              control={
                <Switch
                  checked={values.isDismissible}
                  onChange={(event) => formik.setFieldValue("isDismissible", event.target.checked)}
                />
              }
              label="People can dismiss it"
            />
          </Grid>
        </Grid>
        <Stack spacing={2}>
          <Typography variant="subtitle2">Show to</Typography>
          <ToggleButtonGroup
            exclusive
            fullWidth
            color="primary"
            value={values.audience}
            onChange={(_, value) => value && formik.setFieldValue("audience", value)}
          >
            <ToggleButton value="all">All organizations</ToggleButton>
            <ToggleButton value="organizations">Chosen organizations</ToggleButton>
          </ToggleButtonGroup>
          {values.audience === "organizations" && (
            <OrganizationPicker
              value={values.organizations}
              onChange={(selected) => formik.setFieldValue("organizations", selected)}
              onBlur={() => formik.setFieldTouched("organizations", true)}
              error={organizationsError}
            />
          )}
        </Stack>
        <ScheduleFields formik={formik} />
        <Grid container spacing={2}>
          <Grid item xs={12} sm={5}>
            <TextField
              variant="outlined"
              label="Link label"
              placeholder="e.g. Learn more"
              fullWidth
              {...formik.getFieldProps("linkLabel")}
              error={Boolean(fieldError("linkLabel"))}
              helperText={fieldError("linkLabel")}
            />
          </Grid>
          <Grid item xs={12} sm={7}>
            <TextField
              variant="outlined"
              label="Link URL"
              placeholder="https://"
              fullWidth
              {...formik.getFieldProps("linkUrl")}
              error={Boolean(fieldError("linkUrl"))}
              helperText={fieldError("linkUrl")}
            />
          </Grid>
        </Grid>
      </Stack>
    </AppModal>
  );
};

export default AnnouncementModal;
