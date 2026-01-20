import { useState } from "react";
import { createCase } from "../../services/caseService";
import "./NewCase.scss";

export default function NewCase() {
  const [form, setForm] = useState({
    clientName: "",
    email: "",
    phone: "",
    caseType: "",
    priority: "Medium",
    description: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  // Validate form fields
  const validate = () => {
    const newErrors = {};
    if (!form.clientName.trim()) newErrors.clientName = "Client Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Invalid email address";
    if (!form.caseType.trim()) newErrors.caseType = "Case Type is required";
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    setSuccessMessage("");

    // Simulate API call
    const response = await createCase(form);

    if (response.success) {
      setSuccessMessage("✅ Case intake submitted successfully!");
      setForm({
        clientName: "",
        email: "",
        phone: "",
        caseType: "",
        priority: "Medium",
        description: "",
      });
    }

    setSubmitting(false);
  };

  return (
    <div className="new-case">
      <h1 className="page-title">New Case Intake</h1>
      <div className="breadcrumbs">Home &gt; Intake &gt; New Case</div>

      <form onSubmit={handleSubmit} className="intake-form">
        <h2>Client Information</h2>

        <div className="form-group">
          <label>Client Name*</label>
          <input
            type="text"
            name="clientName"
            value={form.clientName}
            onChange={handleChange}
          />
          {errors.clientName && <p className="error">{errors.clientName}</p>}
        </div>

        <div className="form-group">
          <label>Email*</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label>Phone (Optional)</label>
          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={handleChange}
          />
        </div>

        <h2>Case Information</h2>

        <div className="form-group">
          <label>Case Type*</label>
          <select
            name="caseType"
            value={form.caseType}
            onChange={handleChange}
          >
            <option value="">Select case type</option>
            <option value="Civil">Civil</option>
            <option value="Corporate">Corporate</option>
            <option value="Criminal">Criminal</option>
          </select>
          {errors.caseType && <p className="error">{errors.caseType}</p>}
        </div>

        <div className="form-group">
          <label>Priority</label>
          <select
            name="priority"
            value={form.priority}
            onChange={handleChange}
          >
            <option value="High">High</option>
            <option value="Medium">Medium (default)</option>
            <option value="Low">Low</option>
          </select>
        </div>

        <div className="form-group">
          <label>Case Description</label>
          <textarea
            name="description"
            rows="4"
            value={form.description}
            onChange={handleChange}
          />
        </div>

        <div className="actions">
          <button
            type="submit"
            className="btn-submit"
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Submit Intake"}
          </button>
          <button
            type="button"
            className="btn-cancel"
            onClick={() => setForm({
              clientName: "",
              email: "",
              phone: "",
              caseType: "",
              priority: "Medium",
              description: "",
            })}
          >
            Cancel
          </button>
        </div>

        {successMessage && (
          <p className="success-message">{successMessage}</p>
        )}
      </form>
    </div>
  );
}
