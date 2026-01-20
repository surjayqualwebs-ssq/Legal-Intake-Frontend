import { useEffect, useState } from "react";
import { getCases, updateCaseStatus } from "../../services/caseService";
import toast from 'react-hot-toast';
import "./Clients.scss";

export default function Clients() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClients = async () => {
      const data = await getCases();
      const approvedClients = data.filter((c) => c.status === "Active" || c.status === "Approved");
      setClients(approvedClients);
      setLoading(false);
    };
    fetchClients();
  }, []);

  const handleReject = async (id) => {
    const result = await updateCaseStatus(id, "Rejected");
    if (result.success) {
      setClients((prev) => prev.filter((c) => c.id !== id));
      toast.success("Client rejected and sent back to Intake.");
    } else {
      toast.error("Failed to update client status.");
    }
  };

  if (loading) return <p>Loading clients...</p>;

  return (
    <div className="clients-page">
      <h1 className="page-title">Clients</h1>

      <table className="clients-table">
        <thead>
          <tr>
            <th>Client ID</th>
            <th>Name</th>
            <th>Type</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((client) => (
            <tr key={client.id}>
              <td>{client.id}</td>
              <td>{client.clientName}</td>
              <td>{client.caseType}</td>
              <td>{client.status}</td>
              <td>
                <button className="btn-reject" onClick={() => handleReject(client.id)}>
                  Reject
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
