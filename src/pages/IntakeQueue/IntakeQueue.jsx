import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { getCases } from "../../services/caseService";
import "./IntakeQueue.scss";

export default function IntakeQueue() {
  const [cases, setCases] = useState([]);
  const [filteredCases, setFilteredCases] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const data = await getCases();
      setCases(data);
      setFilteredCases(data);
    };
    fetchData();
  }, []);

  // Filter by search + status
  useEffect(() => {
    let updated = [...cases];

    if (search) {
      updated = updated.filter((item) =>
        item.clientName.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (statusFilter) {
      updated = updated.filter((item) => item.status === statusFilter);
    }

    setFilteredCases(updated);
  }, [search, statusFilter, cases]);

  return (
    <div className="intake-queue">
      <h1 className="page-title">Intake Queue</h1>
        <button className="btn-new-intake" onClick= {() => navigate("/intake/new")}>
          + New Intake
        </button>
      {/* Filters */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search by client name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        <select
          className="status-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Review">Review</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* Table */}
      <div className="case-table">
        <table>
          <thead>
            <tr>
              <th>Case ID</th>
              <th>Client</th>
              <th>Type</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredCases.length > 0 ? (
              filteredCases.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.clientName}</td>
                  <td>{item.caseType}</td>
                  <td>{item.status}</td>
                  <td>
                    <Link to={`/case/${item.id}`}>
                      <button className="btn-review">Review</button>
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="no-data">
                  No intakes match your search or filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
