import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { getCaseById, updateCaseStatus } from '../../services/caseService';
import './CaseDetails.scss';

export default function CaseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [caseData, setCaseData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCase = async () => {
      setLoading(true);
      const result = await getCaseById(id);
      console.log('[CaseDetails] Case ID:', id, '→', result);
      if (result) {
        setCaseData(result);
      } else {
        toast.error('⚠️ Case not found!');
      }
      setLoading(false);
    };
    fetchCase();
  }, [id]);

  // Show loading or missing case messages
  if (loading) return <p className="loading">Loading case details...</p>;
  if (!caseData) return <p className="error">Case not found</p>;

  // Update case status with feedback
  const handleStatusUpdate = async (status) => {
    const result = await updateCaseStatus(id, status);
    if (result.success) {
      toast.success(`✅ Case marked as ${status}`);
      navigate('/'); // redirect to Dashboard
    } else {
      toast.error('❌ Failed to update case status');
    }
  };

  return (
    <div className="case-details">
      <h1>Case Details</h1>
      <div className="case-info">
        <p><strong>Client:</strong> {caseData.clientName}</p>
        <p><strong>Type:</strong> {caseData.caseType}</p>
        <p><strong>Priority:</strong> {caseData.priority}</p>
        <p><strong>Status:</strong> {caseData.status}</p>
      </div>

      <div className="case-actions">
        <button className="btn-approve" onClick={() => handleStatusUpdate('Active')}>
          Approve
        </button>
        <button className="btn-reject" onClick={() => handleStatusUpdate('Rejected')}>
          Reject
        </button>
        <button className="btn-back" onClick={() => navigate(-1)}>
          Back
        </button>
      </div>
    </div>
  );
}
