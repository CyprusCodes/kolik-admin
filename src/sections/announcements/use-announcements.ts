import { useState } from "react";
import toast from "react-hot-toast";
import { isAxiosError } from "axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import getAnnouncements from "src/services/announcements/getAnnouncements";
import postAnnouncement from "src/services/announcements/postAnnouncement";
import putAnnouncement from "src/services/announcements/putAnnouncement";
import deleteAnnouncement from "src/services/announcements/deleteAnnouncement";
import { apiErrorMessage } from "src/sections/auth/api-error-message";
import type { Announcement, AnnouncementInput } from "src/types/announcement";

const QUERY_KEY = ["announcements"];
const FALLBACK = "Something went wrong. Try again.";

const errorMessage = (error: unknown) => {
  if (isAxiosError(error) && Array.isArray(error.response?.data)) {
    const [first] = error.response.data as { message?: string }[];
    if (first?.message) return first.message;
  }
  return apiErrorMessage(error, FALLBACK);
};

export const useAnnouncements = () => {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState<Announcement | "new" | null>(null);
  const [deleting, setDeleting] = useState<Announcement | null>(null);

  const query = useQuery({
    queryKey: QUERY_KEY,
    queryFn: () => getAnnouncements().then((response) => response.data.announcements),
  });

  const refresh = () => queryClient.invalidateQueries({ queryKey: QUERY_KEY });

  const save = useMutation({
    mutationFn: (values: AnnouncementInput) =>
      editing && editing !== "new"
        ? putAnnouncement(editing.announcementId, values)
        : postAnnouncement(values),
    onSuccess: () => {
      toast.success(editing === "new" ? "Announcement published" : "Announcement updated");
      setEditing(null);
      refresh();
    },
    onError: (error) => toast.error(errorMessage(error)),
  });

  const remove = useMutation({
    mutationFn: (announcement: Announcement) => deleteAnnouncement(announcement.announcementId),
    onSuccess: () => {
      toast.success("Announcement deleted");
      setDeleting(null);
      refresh();
    },
    onError: (error) => toast.error(errorMessage(error)),
  });

  return {
    announcements: query.data ?? [],
    isLoading: query.isLoading,
    editing,
    setEditing,
    deleting,
    setDeleting,
    save,
    remove,
  };
};
