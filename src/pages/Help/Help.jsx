import "./Help.scss";

export default function Help() {
  return (
    <div className="help-page">
      <h1>Help & Support</h1>
      <p>
        Welcome to the Legal Intake Management System! Here you can find help on how to use the system effectively.
      </p>

      <section>
        <h2>Common Actions</h2>
        <ul>
          <li><strong>Dashboard:</strong> View overall intake statistics and case statuses.</li>
          <li><strong>Intake Queue:</strong> Add or review new case requests.</li>
          <li><strong>Clients:</strong> Manage approved client cases.</li>
          <li><strong>Case Details:</strong> Approve or reject case requests.</li>
        </ul>
      </section>

      <section>
        <h2>Need More Help?</h2>
        <p>
          If you face issues or have questions, contact the system administrator at{" "}
          <a href="mailto:support@legalims.com">support@legalims.com</a>.
        </p>
      </section>
    </div>
  );
}
