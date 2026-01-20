import { useEffect, useState } from "react";
import { Link } from "react-router-dom"; // ✅ Add this line
import { getCases } from "../../services/caseService";
import "./Dashboard.scss";

export default function Dashboard() {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getCases();
      setCases(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  if (loading) return <div className="loading">Loading...</div>;

  const pending = cases.filter((c) => c.status === "Pending").length;
  const approved = cases.filter((c) => c.status === "Approved").length;
  const rejected = cases.filter((c) => c.status === "Rejected").length;

  return (
    <div className="dashboard-container">
      <h1 className="page-title">Dashboard</h1>

      {/* Summary Cards */}
      <div className="summary-grid">
        <div className="summary-card bg-yellow-100 border-l-4 border-yellow-400">
          <h3 className="text-lg font-semibold">Pending Intakes</h3>
          <p className="text-4xl font-bold text-yellow-700">{pending}</p>
        </div>

        <div className="summary-card bg-green-100 border-l-4 border-green-500">
          <h3 className="text-lg font-semibold">Approved</h3>
          <p className="text-4xl font-bold text-green-700">{approved}</p>
        </div>

        <div className="summary-card bg-red-100 border-l-4 border-red-500">
          <h3 className="text-lg font-semibold">Rejected</h3>
          <p className="text-4xl font-bold text-red-700">{rejected}</p>
        </div>
      </div>

      {/* Case Table */}
      <div className="case-table mt-10">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-primary text-white">
              <th className="py-2 px-4 text-left">Case ID</th>
              <th className="py-2 px-4 text-left">Client Name</th>
              <th className="py-2 px-4 text-left">Status</th>
              <th className="py-2 px-4 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {cases.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50 border-b">
                <td className="py-2 px-4">{item.id}</td>
                <td className="py-2 px-4">{item.clientName}</td>
                <td className="py-2 px-4">{item.status}</td>
                <td className="py-2 px-4">
                  <Link to={`/case/${item.id}`}>
                    <button className="btn-view">View</button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
