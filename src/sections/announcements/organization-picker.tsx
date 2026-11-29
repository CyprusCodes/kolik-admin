import { Autocomplete, Box, TextField, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import getOrganizations from "src/services/organizations/getOrganizations";
import type { AnnouncementOrganization } from "src/types/announcement";

type Option = AnnouncementOrganization & { parentOrganizationName?: string | null };

interface OrganizationPickerProps {
  value: AnnouncementOrganization[];
  onChange: (value: AnnouncementOrganization[]) => void;
  onBlur: () => void;
  error?: string;
}

const OrganizationPicker = ({ value, onChange, onBlur, error }: OrganizationPickerProps) => {
  const { data, isLoading } = useQuery({
    queryKey: ["organizations", "spotlight"],
    queryFn: () => getOrganizations({ pageSize: 500 }).then((response) => response.data.organizations),
  });

  const options: Option[] = (data ?? []).map((organization) => ({
    organizationId: organization.organizationId,
    organizationName: organization.organizationName,
    parentOrganizationName: organization.parentOrganizationName,
  }));

  return (
    <Autocomplete<Option, true>
      multiple
      options={options}
      loading={isLoading}
      value={value}
      filterSelectedOptions
      onChange={(_, selected) =>
        onChange(
          selected.map(({ organizationId, organizationName }) => ({ organizationId, organizationName })),
        )
      }
      onBlur={onBlur}
      getOptionLabel={(option) => option.organizationName}
      isOptionEqualToValue={(option, selected) => option.organizationId === selected.organizationId}
      renderOption={(props, option) => (
        <Box component="li" {...props} key={option.organizationId}>
          <Box>
            <Typography variant="body2">{option.organizationName}</Typography>
            {option.parentOrganizationName && (
              <Typography variant="caption" color="text.secondary">
                {option.parentOrganizationName}
              </Typography>
            )}
          </Box>
        </Box>
      )}
      renderInput={(params) => (
        <TextField
          {...params}
          variant="outlined"
          label="Organizations"
          placeholder={value.length ? "" : "Search organizations"}
          error={Boolean(error)}
          helperText={error}
        />
      )}
    />
  );
};

export default OrganizationPicker;
