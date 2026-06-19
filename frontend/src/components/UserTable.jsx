const COLORS = ["#4338ca", "#0f766e", "#b45309", "#be185d", "#1d4ed8", "#7c3aed"];

function colorFor(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return COLORS[Math.abs(hash) % COLORS.length];
}

function initials(name) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function formatDob(dob) {
  if (!dob) return "—";
  // accepts both "1990-01-14" and "14/01/1990"
  if (dob.includes("-")) {
    const [y, m, d] = dob.split("-");
    return `${d}/${m}/${y}`;
  }
  return dob;
}

export default function UserTable({ users, onEdit, onDelete, loading }) {
  if (loading) {
    return (
      <div className="card">
        <div className="empty-state">Loading users…</div>
      </div>
    );
  }

  if (!users.length) {
    return (
      <div className="card">
        <div className="empty-state">
          <h3>No users found</h3>
          <p>Try a different search, or add a new user to get started.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Mobile</th>
            <th>Date of birth</th>
            <th>Gender</th>
            <th>Address</th>
            <th style={{ textAlign: "right" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => {
            const primaryAddr = u.addresses?.find((a) => a.primary) || u.addresses?.[0];
            return (
              <tr key={u.id}>
                <td>
                  <div className="user-cell">
                    <div className="avatar" style={{ background: colorFor(u.user_name) }}>
                      {initials(u.user_name)}
                    </div>
                    <span className="user-name">{u.user_name}</span>
                  </div>
                </td>
                <td>{u.mobile}</td>
                <td>{formatDob(u.dob)}</td>
                <td>
                  <span className="tag">{u.gender}</span>
                </td>
                <td className="muted">
                  {primaryAddr ? `${primaryAddr.city}, ${primaryAddr.country}` : "—"}
                </td>
                <td>
                  <div className="actions">
                    <button className="icon-btn" title="Edit" onClick={() => onEdit(u)}>
                      ✎
                    </button>
                    <button
                      className="icon-btn danger"
                      title="Delete"
                      onClick={() => onDelete(u)}
                    >
                      ✕
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
