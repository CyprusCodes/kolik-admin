import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { addDays, format, parseISO, subDays } from "date-fns";
import { useDebouncedValue } from "src/hooks/use-debounced-value";
import type { FilterSpec } from "src/components/paginated-table/platform-xest-table";

export const FILTER_KEYS = [
  "organization",
  "channel",
  "status",
  "type",
  "sentThrough",
  "from",
  "to",
] as const;
export type CommunicationFilterKey = (typeof FILTER_KEYS)[number];

const DATE_FORMAT = "yyyy-MM-dd";
const defaultFrom = () => format(subDays(new Date(), 30), DATE_FORMAT);
const defaultTo = () => format(new Date(), DATE_FORMAT);

const COLUMNS: Record<Exclude<CommunicationFilterKey, "from" | "to">, string> = {
  organization: "communication_records.organization_id",
  channel: "communication_records.channel",
  status: "communication_records.status",
  type: "communication_records.type",
  sentThrough: "communication_records.sent_through",
};

export const useCommunicationFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebouncedValue(search, 300);

  const values = useMemo(() => {
    const read = (key: CommunicationFilterKey) => searchParams.get(key);
    return {
      organization: read("organization"),
      channel: read("channel"),
      status: read("status"),
      type: read("type"),
      sentThrough: read("sentThrough"),
      from: read("from") ?? defaultFrom(),
      to: read("to") ?? defaultTo(),
    };
  }, [searchParams]);

  const setFilter = (key: CommunicationFilterKey, value: string | null) =>
    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      next.set(key, value ?? "");
      if (!value && key !== "from" && key !== "to") {
        next.delete(key);
      }
      return next;
    });

  const filters: FilterSpec[] = [
    ...(Object.keys(COLUMNS) as (keyof typeof COLUMNS)[]).flatMap((key) =>
      values[key] ? [{ column: COLUMNS[key], operation: "equals", value: values[key] as string }] : [],
    ),
    ...(values.from
      ? [{ column: "communication_records.created_at", operation: "isDateOnOrAfter", value: values.from }]
      : []),
    ...(values.to
      ? [
          {
            column: "communication_records.created_at",
            operation: "isDateBefore",
            value: format(addDays(parseISO(values.to), 1), DATE_FORMAT),
          },
        ]
      : []),
    ...(debouncedSearch.trim()
      ? [
          {
            column: "communication_records.search",
            operation: "searchCommunications",
            value: debouncedSearch.trim(),
          },
        ]
      : []),
  ];

  const hasFilters = Boolean(search) || FILTER_KEYS.some((key) => searchParams.has(key));

  return {
    search,
    setSearch,
    values,
    setFilter,
    filters,
    hasFilters,
    clear: () => {
      setSearch("");
      setSearchParams((current) => {
        const next = new URLSearchParams(current);
        FILTER_KEYS.forEach((key) => next.delete(key));
        return next;
      });
    },
  };
};

export type CommunicationFilters = ReturnType<typeof useCommunicationFilters>;
