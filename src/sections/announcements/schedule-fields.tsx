import { Grid, TextField } from "@mui/material";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import type { AnnouncementFormik } from "./use-announcement-form";

const ScheduleFields = ({ formik }: { formik: AnnouncementFormik }) => {
  const pickers = [
    { name: "startsAt" as const, label: "Starts", placeholder: "Right away" },
    { name: "endsAt" as const, label: "Ends", placeholder: "When you delete it" },
  ];

  return (
    <Grid container spacing={2}>
      {pickers.map(({ name, label, placeholder }) => {
        const error = formik.errors[name] as string | undefined;
        return (
          <Grid item xs={12} sm={6} key={name}>
            <DateTimePicker
              label={label}
              inputFormat="dd/MM/yyyy HH:mm"
              ampm={false}
              value={formik.values[name]}
              onChange={(value) => formik.setFieldValue(name, value)}
              componentsProps={{ actionBar: { actions: ["clear", "accept"] } }}
              renderInput={(params) => (
                <TextField
                  variant="outlined"
                  {...params}
                  fullWidth
                  inputProps={{ ...params.inputProps, placeholder }}
                  error={Boolean(error)}
                  helperText={error}
                />
              )}
            />
          </Grid>
        );
      })}
    </Grid>
  );
};

export default ScheduleFields;
