import React, { useState, useEffect, useMemo } from "react";
import styled from "styled-components";
import {
  ScrollText,
  Search,
  RefreshCw,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Download,
} from "lucide-react";

const Container = styled.div`
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  gap: 1rem;
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const Button = styled.button`
  padding: 0.625rem 1.25rem;
  background: ${(props) =>
    props.variant === "outline" ? "transparent" : "#2563eb"};
  color: ${(props) => (props.variant === "outline" ? "#2563eb" : "white")};
  border: ${(props) =>
    props.variant === "outline" ? "1px solid #2563eb" : "none"};
  border-radius: 0.5rem;
  font-weight: 600;
  font-size: 0.875rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.2s;

  &:hover {
    opacity: 0.9;
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

const FilterBar = styled.div`
  background: white;
  padding: 1.25rem 1.5rem;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  margin-bottom: 1.5rem;
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  align-items: center;
`;

const SearchInput = styled.div`
  flex: 1;
  min-width: 220px;
  position: relative;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.625rem 1rem 0.625rem 2.5rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 0.875rem;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

const DateInput = styled.input`
  padding: 0.625rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 0.875rem;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

const SearchIcon = styled(Search)`
  position: absolute;
  left: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  color: #9ca3af;
`;

const Select = styled.select`
  padding: 0.625rem 2.5rem 0.625rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  background: white;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

const CapNotice = styled.p`
  font-size: 0.75rem;
  color: #9ca3af;
  margin: -0.75rem 0 1rem;
`;

const Section = styled.div`
  background: white;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const TableWrap = styled.div`
  overflow-x: auto;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 760px;
`;

const Thead = styled.thead`
  background: #f9fafb;
  border-bottom: 1px solid #e5e7eb;
`;

const Th = styled.th`
  padding: 0.75rem 1rem;
  text-align: left;
  font-size: 0.75rem;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  white-space: nowrap;
`;

const Tr = styled.tr`
  border-bottom: 1px solid #e5e7eb;

  &:hover {
    background: #f9fafb;
  }
`;

const Td = styled.td`
  padding: 0.875rem 1rem;
  font-size: 0.875rem;
  color: #1f2937;
  vertical-align: top;
`;

const Mono = styled.span`
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.8125rem;
  color: #4b5563;
`;

const ActionBadge = styled.span`
  display: inline-block;
  padding: 0.25rem 0.625rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  white-space: nowrap;
  background: ${(props) => {
    const a = (props.$action || "").toLowerCase();
    if (a.includes("delete")) return "#fef2f2";
    if (a.includes("submitted") || a.includes("create")) return "#f0fdf4";
    if (a.includes("update") || a.includes("edit")) return "#eff6ff";
    if (a.includes("login") || a.includes("verif")) return "#faf5ff";
    return "#f3f4f6";
  }};
  color: ${(props) => {
    const a = (props.$action || "").toLowerCase();
    if (a.includes("delete")) return "#b91c1c";
    if (a.includes("submitted") || a.includes("create")) return "#166534";
    if (a.includes("update") || a.includes("edit")) return "#1d4ed8";
    if (a.includes("login") || a.includes("verif")) return "#7e22ce";
    return "#374151";
  }};
`;

const ResourceTag = styled.span`
  font-size: 0.75rem;
  color: #6b7280;

  &::first-letter {
    text-transform: uppercase;
  }
`;

const DetailsToggle = styled.button`
  background: none;
  border: none;
  color: #2563eb;
  font-size: 0.8125rem;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0;
`;

const DetailsPre = styled.pre`
  margin-top: 0.5rem;
  padding: 0.75rem;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 0.375rem;
  font-size: 0.75rem;
  color: #374151;
  white-space: pre-wrap;
  word-break: break-word;
  max-width: 360px;
`;

const EmptyState = styled.div`
  padding: 3rem;
  text-align: center;
  color: #6b7280;
`;

const Alert = styled.div`
  padding: 1rem;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #b91c1c;
  margin-bottom: 1.5rem;
`;

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 4rem;

  &::after {
    content: "";
    width: 40px;
    height: 40px;
    border: 4px solid #e5e7eb;
    border-top-color: #2563eb;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

const PaginationBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  border-top: 1px solid #e5e7eb;
  font-size: 0.875rem;
  color: #6b7280;
`;

const PageButtons = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const PageButton = styled.button`
  padding: 0.4rem 0.75rem;
  border: 1px solid #d1d5db;
  background: white;
  border-radius: 0.375rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.8125rem;
  color: #374151;

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  &:hover:not(:disabled) {
    background: #f9fafb;
  }
`;

const PAGE_SIZE = 20;
// The backend (/api/audit-logs) caps how many rows it returns via `limit`
// (its own internal default is 100). We request a larger page from the
// server and paginate client-side within that set — this is not "true"
// server-side pagination, just a bigger single fetch.
const FETCH_LIMIT = 500;
const API_BASE = "http://localhost:5001/api";

// Matches routes/admin.py: GET /api/audit-logs?limit=<n>&action=<optional>
// Each log entry (AuditLog.to_dict()) is assumed to include:
// { id, user_id, action, resource_type, resource_id, details: {...}, ip_address, timestamp }
const AuditLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [actionFilter, setActionFilter] = useState("all");
  const [resourceFilter, setResourceFilter] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [page, setPage] = useState(1);
  const [expandedRows, setExpandedRows] = useState({});

  useEffect(() => {
    fetchLogs();
  }, []);

  // Action filtering is supported server-side, so pass it through when set —
  // this also means changing it triggers a fresh fetch rather than only a
  // client-side re-filter.
  const fetchLogs = async (isRefresh = false, action = actionFilter) => {
    isRefresh ? setRefreshing(true) : setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({ limit: String(FETCH_LIMIT) });
      if (action && action !== "all") params.set("action", action);
      const res = await fetch(`${API_BASE}/audit-logs?${params.toString()}`, {
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to fetch audit logs");
      const data = await res.json();
      setLogs(data.logs || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleActionFilterChange = (value) => {
    setActionFilter(value);
    fetchLogs(false, value);
  };

  const actionTypes = useMemo(() => {
    return Array.from(new Set(logs.map((l) => l.action).filter(Boolean)));
  }, [logs]);

  const resourceTypes = useMemo(() => {
    return Array.from(
      new Set(logs.map((l) => l.resource_type).filter(Boolean)),
    );
  }, [logs]);

  // Resource type, search, and date range aren't supported by the backend
  // query params, so those stay client-side filters over the fetched page.
  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      const detailsStr = log.details
        ? JSON.stringify(log.details).toLowerCase()
        : "";
      const matchesSearch =
        !searchTerm ||
        String(log.user_id ?? "").includes(searchTerm) ||
        log.ip_address?.includes(searchTerm) ||
        detailsStr.includes(searchTerm.toLowerCase()) ||
        String(log.resource_id ?? "").includes(searchTerm);
      const matchesResource =
        resourceFilter === "all" || log.resource_type === resourceFilter;
      const logDate = new Date(log.timestamp);
      const matchesStart = !startDate || logDate >= new Date(startDate);
      const matchesEnd = !endDate || logDate <= new Date(endDate + "T23:59:59");
      return matchesSearch && matchesResource && matchesStart && matchesEnd;
    });
  }, [logs, searchTerm, resourceFilter, startDate, endDate]);

  const totalPages = Math.max(1, Math.ceil(filteredLogs.length / PAGE_SIZE));
  const pagedLogs = filteredLogs.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );

  useEffect(() => {
    setPage(1);
  }, [searchTerm, actionFilter, resourceFilter, startDate, endDate]);

  const toggleExpanded = (id) => {
    setExpandedRows((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleExport = () => {
    const rows = [
      [
        "Timestamp",
        "User ID",
        "Action",
        "Resource Type",
        "Resource ID",
        "IP Address",
        "Details",
      ],
    ];
    filteredLogs.forEach((log) => {
      rows.push([
        new Date(log.timestamp).toISOString(),
        log.user_id ?? "",
        log.action || "",
        log.resource_type || "",
        log.resource_id ?? "",
        log.ip_address || "",
        log.details ? JSON.stringify(log.details).replace(/,/g, ";") : "",
      ]);
    });
    const csv = rows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "audit-logs.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Container>
      <Header>
        <Title>
          <ScrollText size={28} />
          Audit Logs
        </Title>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <Button
            variant="outline"
            onClick={() => fetchLogs(true)}
            disabled={refreshing}
          >
            <RefreshCw size={16} />
            Refresh
          </Button>
          <Button onClick={handleExport} disabled={filteredLogs.length === 0}>
            <Download size={16} />
            Export CSV
          </Button>
        </div>
      </Header>

      {error && (
        <Alert>
          <AlertCircle size={20} />
          {error}
        </Alert>
      )}

      <FilterBar>
        <SearchInput>
          <SearchIcon size={18} />
          <Input
            type="text"
            placeholder="Search by user ID, IP, or details..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </SearchInput>
        <Select
          value={actionFilter}
          onChange={(e) => handleActionFilterChange(e.target.value)}
        >
          <option value="all">All Actions</option>
          {actionTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </Select>
        <Select
          value={resourceFilter}
          onChange={(e) => setResourceFilter(e.target.value)}
        >
          <option value="all">All Resources</option>
          {resourceTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </Select>
        <DateInput
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          aria-label="Start date"
        />
        <DateInput
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          aria-label="End date"
        />
      </FilterBar>

      <Section>
        {loading ? (
          <LoadingSpinner />
        ) : filteredLogs.length === 0 ? (
          <EmptyState>
            {logs.length === 0
              ? "No audit log entries yet"
              : "No entries match your filters"}
          </EmptyState>
        ) : (
          <>
            <TableWrap>
              <Table>
                <Thead>
                  <Tr>
                    <Th>Timestamp</Th>
                    <Th>User ID</Th>
                    <Th>Action</Th>
                    <Th>Resource</Th>
                    <Th>IP Address</Th>
                    <Th>Details</Th>
                  </Tr>
                </Thead>
                <tbody>
                  {pagedLogs.map((log) => (
                    <Tr key={log.id}>
                      <Td>
                        <Mono>{new Date(log.timestamp).toLocaleString()}</Mono>
                      </Td>
                      <Td>
                        <Mono>{log.user_id ?? "—"}</Mono>
                      </Td>
                      <Td>
                        <ActionBadge $action={log.action}>
                          {log.action}
                        </ActionBadge>
                      </Td>
                      <Td>
                        <ResourceTag>
                          {log.resource_type}
                          {log.resource_id != null
                            ? ` #${log.resource_id}`
                            : ""}
                        </ResourceTag>
                      </Td>
                      <Td>
                        <Mono>{log.ip_address || "—"}</Mono>
                      </Td>
                      <Td>
                        {log.details && Object.keys(log.details).length > 0 ? (
                          <>
                            <DetailsToggle
                              onClick={() => toggleExpanded(log.id)}
                            >
                              {expandedRows[log.id] ? (
                                <>
                                  <ChevronUp size={14} />
                                  Hide
                                </>
                              ) : (
                                <>
                                  <ChevronDown size={14} />
                                  View
                                </>
                              )}
                            </DetailsToggle>
                            {expandedRows[log.id] && (
                              <DetailsPre>
                                {JSON.stringify(log.details, null, 2)}
                              </DetailsPre>
                            )}
                          </>
                        ) : (
                          <span style={{ color: "#9ca3af" }}>—</span>
                        )}
                      </Td>
                    </Tr>
                  ))}
                </tbody>
              </Table>
            </TableWrap>

            <PaginationBar>
              <span>
                Showing {(page - 1) * PAGE_SIZE + 1}–
                {Math.min(page * PAGE_SIZE, filteredLogs.length)} of{" "}
                {filteredLogs.length} loaded entries
              </span>
              <PageButtons>
                <PageButton
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  <ChevronLeft size={14} />
                  Prev
                </PageButton>
                <PageButton
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                >
                  Next
                  <ChevronRight size={14} />
                </PageButton>
              </PageButtons>
            </PaginationBar>
          </>
        )}
      </Section>
    </Container>
  );
};

export default AuditLogs;
