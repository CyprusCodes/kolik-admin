import { Button, Stack } from "@mui/material";
import { Add as AddIcon } from "@mui/icons-material";
import ConfirmDialog from "src/components/confirm-dialog";
import { AppCard } from "src/components/kolik/app-card";
import { PageHeader } from "src/components/kolik/page-header";
import AnnouncementModal from "src/sections/announcements/announcement-modal";
import AnnouncementsTable from "src/sections/announcements/announcements-table";
import { useAnnouncements } from "src/sections/announcements/use-announcements";

const AnnouncementsPage = () => {
  const { announcements, isLoading, editing, setEditing, deleting, setDeleting, save, remove } =
    useAnnouncements();

  return (
    <Stack spacing={3}>
      <PageHeader
        title="Announcements"
        info="Banners shown above the top bar in Kolik. Schedule them, target organizations, and choose whether people can dismiss them."
        actions={
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => setEditing("new")}>
            New announcement
          </Button>
        }
      />
      <AppCard>
        <AnnouncementsTable
          announcements={announcements}
          isLoading={isLoading}
          onEdit={setEditing}
          onDelete={setDeleting}
        />
      </AppCard>
      {editing && (
        <AnnouncementModal
          key={editing === "new" ? "new" : editing.announcementId}
          open
          announcement={editing === "new" ? null : editing}
          saving={save.isPending}
          onClose={() => setEditing(null)}
          onSave={(values) => save.mutate(values)}
        />
      )}
      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete announcement?"
        message="The banner disappears from Kolik straight away. This can't be undone."
        confirmLabel="Delete"
        danger
        loading={remove.isPending}
        onCancel={() => setDeleting(null)}
        onConfirm={() => deleting && remove.mutate(deleting)}
      />
    </Stack>
  );
};

export default AnnouncementsPage;
