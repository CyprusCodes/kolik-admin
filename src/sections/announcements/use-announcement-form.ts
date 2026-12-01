import { useFormik } from "formik";
import * as Yup from "yup";
import type {
  Announcement,
  AnnouncementAudience,
  AnnouncementInput,
  AnnouncementOrganization,
  AnnouncementSeverity,
} from "src/types/announcement";

export interface AnnouncementFormValues {
  message: string;
  severity: AnnouncementSeverity;
  audience: AnnouncementAudience;
  organizations: AnnouncementOrganization[];
  linkLabel: string;
  linkUrl: string;
  isDismissible: boolean;
  startsAt: Date | null;
  endsAt: Date | null;
}

const toDate = (value: string | null) => (value ? new Date(value) : null);

const initialValues = (announcement: Announcement | null): AnnouncementFormValues => ({
  message: announcement?.message ?? "",
  severity: announcement?.severity ?? "info",
  audience: announcement?.audience ?? "all",
  organizations: announcement?.organizations ?? [],
  linkLabel: announcement?.linkLabel ?? "",
  linkUrl: announcement?.linkUrl ?? "",
  isDismissible: announcement?.isDismissible ?? true,
  startsAt: toDate(announcement?.startsAt ?? null),
  endsAt: toDate(announcement?.endsAt ?? null),
});

const validationSchema = Yup.object({
  message: Yup.string()
    .trim()
    .required("Write the message people will see")
    .max(500, "Keep it under 500 characters"),
  organizations: Yup.array().when("audience", {
    is: "organizations",
    then: (schema) => schema.min(1, "Choose at least one organization"),
  }),
  linkLabel: Yup.string()
    .trim()
    .max(60, "Keep it under 60 characters")
    .when("linkUrl", {
      is: (url: string | undefined) => Boolean(url?.trim()),
      then: (schema) => schema.required("Add a label for the link"),
    }),
  linkUrl: Yup.string()
    .trim()
    .url("Enter a full URL, starting with https://")
    .max(500, "Keep it under 500 characters"),
  startsAt: Yup.date().nullable().typeError("Enter a valid date and time"),
  endsAt: Yup.date()
    .nullable()
    .typeError("Enter a valid date and time")
    .when("startsAt", {
      is: (startsAt: Date | null) => startsAt instanceof Date && !Number.isNaN(startsAt.getTime()),
      then: (schema) => schema.min(Yup.ref("startsAt"), "End time must be after the start time"),
    }),
});

const toInput = (values: AnnouncementFormValues): AnnouncementInput => {
  const linkUrl = values.linkUrl.trim();
  return {
    message: values.message.trim(),
    severity: values.severity,
    audience: values.audience,
    organizationIds:
      values.audience === "organizations"
        ? values.organizations.map((organization) => organization.organizationId)
        : [],
    linkLabel: linkUrl ? values.linkLabel.trim() : null,
    linkUrl: linkUrl || null,
    isDismissible: values.isDismissible,
    startsAt: values.startsAt ? values.startsAt.toISOString() : null,
    endsAt: values.endsAt ? values.endsAt.toISOString() : null,
  };
};

export const useAnnouncementForm = (
  announcement: Announcement | null,
  onSave: (values: AnnouncementInput) => void,
) =>
  useFormik<AnnouncementFormValues>({
    initialValues: initialValues(announcement),
    enableReinitialize: true,
    validationSchema,
    onSubmit: (values) => onSave(toInput(values)),
  });

export type AnnouncementFormik = ReturnType<typeof useAnnouncementForm>;
