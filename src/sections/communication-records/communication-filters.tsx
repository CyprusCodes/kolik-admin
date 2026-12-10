import { Autocomplete, Box, Button, TextField } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useQuery } from "@tanstack/react-query";
import { format, isValid, parseISO } from "date-fns";
import FilterSelect from "src/components/fields/filter-select";
import getOrganizations from "src/services/organizations/getOrganizations";
import getCommunicationTypes from "src/services/communicationRecords/getCommunicationTypes";
import { channelOptions, sentThroughOptions, statusOptions, typeLabel } from "./labels";
import type { CommunicationFilterKey, CommunicationFilters as Filters } from "./use-communication-filters";

const toDate = (value: string | null) => (value ? parseISO(value) : null);

const DateFilter = ({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string | null;
  onChange: (value: string | null) => void;
}) => (
  <DatePicker
    label={label}
    inputFormat="dd/MM/yyyy"
    value={toDate(value)}
    onChange={(date: Date | null) => {
      if (!date) {
        onChange(null);
      } else if (isValid(date)) {
        onChange(format(date, "yyyy-MM-dd"));
      }
    }}
    renderInput={(params) => <TextField variant="outlined" {...params} sx={{ width: 170 }} />}
  />
);

const CommunicationFilters = ({ filters }: { filters: Filters }) => {
  const { values, setFilter } = filters;
  const { data: organizations = [] } = useQuery({
    queryKey: ["organizations", "spotlight"],
    queryFn: () => getOrganizations({ pageSize: 500 }).then((response) => response.data.organizations),
  });
  const { data: types = [] } = useQuery({
    queryKey: ["communication-records", "types"],
    queryFn: () => getCommunicationTypes().then((response) => response.data.types),
  });
  const typeOptions = [...new Set(types.map((item) => item.type))].map((type) => ({
    value: type,
    label: typeLabel(type),
  }));
  const selectedOrganization =
    organizations.find((organization) => String(organization.organizationId) === values.organization) ?? null;
  const set = (key: CommunicationFilterKey) => (value: string | null) => setFilter(key, value);

  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 2 }}>
      <Autocomplete
        options={organizations}
        value={selectedOrganization}
        getOptionLabel={(organization) => organization.organizationName}
        isOptionEqualToValue={(option, value) => option.organizationId === value.organizationId}
        onChange={(_, organization) =>
          setFilter("organization", organization ? String(organization.organizationId) : null)
        }
        renderInput={(params) => <TextField {...params} variant="outlined" label="Organization" />}
        sx={{ minWidth: 220 }}
      />
      <FilterSelect
        label="Channel"
        allLabel="All channels"
        value={values.channel}
        onChange={set("channel")}
        data={channelOptions}
      />
      <FilterSelect
        label="Status"
        allLabel="All statuses"
        value={values.status}
        onChange={set("status")}
        data={statusOptions}
      />
      <FilterSelect
        label="Type"
        allLabel="All types"
        value={values.type}
        onChange={set("type")}
        data={typeOptions}
      />
      <FilterSelect
        label="Sent through"
        allLabel="Any server"
        value={values.sentThrough}
        onChange={set("sentThrough")}
        data={sentThroughOptions}
      />
      <DateFilter label="From" value={values.from} onChange={set("from")} />
      <DateFilter label="To" value={values.to} onChange={set("to")} />
      {filters.hasFilters && <Button onClick={filters.clear}>Clear filters</Button>}
    </Box>
  );
};

export default CommunicationFilters;
