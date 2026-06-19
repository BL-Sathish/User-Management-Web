import { useState } from "react";

const emptyAddress = () => ({
  address_type: "home",
  door_street: "",
  landmark: "",
  city: "",
  state: "",
  country: "",
  primary: false,
});

function toFormState(user) {
  if (!user) {
    return {
      user_name: "",
      mobile: "",
      dob: "",
      gender: "Male",
      addresses: [emptyAddress()],
    };
  }
  return {
    user_name: user.user_name || "",
    mobile: user.mobile || "",
    dob: user.dob || "",
    gender: user.gender || "Male",
    addresses: user.addresses?.length
      ? user.addresses.map((a) => ({
          address_type: a.address_type || "home",
          door_street: a.door_street || "",
          landmark: a.landmark || "",
          city: a.city || "",
          state: a.state || "",
          country: a.country || "",
          primary: !!a.primary,
        }))
      : [emptyAddress()],
  };
}

export default function UserModal({ user, onClose, onSubmit, submitting }) {
  const [form, setForm] = useState(() => toFormState(user));
  const [errors, setErrors] = useState({});
  const isEdit = !!user;

  const setField = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const setAddressField = (idx, key, value) => {
    setForm((f) => {
      const addresses = [...f.addresses];
      addresses[idx] = { ...addresses[idx], [key]: value };
      return { ...f, addresses };
    });
  };

  const addAddress = () =>
    setForm((f) => ({ ...f, addresses: [...f.addresses, emptyAddress()] }));

  const removeAddress = (idx) =>
    setForm((f) => ({ ...f, addresses: f.addresses.filter((_, i) => i !== idx) }));

  const validate = () => {
    const e = {};
    if (!form.user_name.trim()) e.user_name = "Name is required";
    if (!/^\d{10}$/.test(form.mobile)) e.mobile = "Enter a valid 10-digit number";
    if (!form.dob) e.dob = "Date of birth is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEdit ? "Edit user" : "Add new user"}</h2>
          <button className="close" onClick={onClose}>
            ×
          </button>
        </div>
        <form className="modal-body" onSubmit={handleSubmit}>
          <div className="section-label">Profile</div>
          <div className="form-grid">
            <div className={`field ${errors.user_name ? "error" : ""}`}>
              <label>Full name</label>
              <input
                value={form.user_name}
                onChange={(e) => setField("user_name", e.target.value)}
                placeholder="e.g. Karthik Raja"
              />
              {errors.user_name && <span className="error-msg">{errors.user_name}</span>}
            </div>
            <div className={`field ${errors.mobile ? "error" : ""}`}>
              <label>Mobile</label>
              <input
                value={form.mobile}
                onChange={(e) => setField("mobile", e.target.value.replace(/\D/g, ""))}
                placeholder="9345345352"
                maxLength={10}
              />
              {errors.mobile && <span className="error-msg">{errors.mobile}</span>}
            </div>
            <div className={`field ${errors.dob ? "error" : ""}`}>
              <label>Date of birth</label>
              <input
                type="date"
                value={form.dob}
                onChange={(e) => setField("dob", e.target.value)}
              />
              {errors.dob && <span className="error-msg">{errors.dob}</span>}
            </div>
            <div className="field">
              <label>Gender</label>
              <select value={form.gender} onChange={(e) => setField("gender", e.target.value)}>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          <div className="section-label">Addresses</div>
          {form.addresses.map((addr, idx) => (
            <div
              key={idx}
              style={{
                border: "1px solid var(--border)",
                borderRadius: 8,
                padding: 14,
                marginBottom: 12,
              }}
            >
              <div className="form-grid">
                <div className="field">
                  <label>Type</label>
                  <select
                    value={addr.address_type}
                    onChange={(e) => setAddressField(idx, "address_type", e.target.value)}
                  >
                    <option value="home">Home</option>
                    <option value="office">Office</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="field">
                  <label>Primary</label>
                  <select
                    value={addr.primary ? "yes" : "no"}
                    onChange={(e) => setAddressField(idx, "primary", e.target.value === "yes")}
                  >
                    <option value="no">No</option>
                    <option value="yes">Yes</option>
                  </select>
                </div>
                <div className="field" style={{ gridColumn: "1 / -1" }}>
                  <label>Door no. / street</label>
                  <input
                    value={addr.door_street}
                    onChange={(e) => setAddressField(idx, "door_street", e.target.value)}
                  />
                </div>
                <div className="field" style={{ gridColumn: "1 / -1" }}>
                  <label>Landmark</label>
                  <input
                    value={addr.landmark}
                    onChange={(e) => setAddressField(idx, "landmark", e.target.value)}
                  />
                </div>
                <div className="field">
                  <label>City</label>
                  <input
                    value={addr.city}
                    onChange={(e) => setAddressField(idx, "city", e.target.value)}
                  />
                </div>
                <div className="field">
                  <label>State</label>
                  <input
                    value={addr.state}
                    onChange={(e) => setAddressField(idx, "state", e.target.value)}
                  />
                </div>
                <div className="field">
                  <label>Country</label>
                  <input
                    value={addr.country}
                    onChange={(e) => setAddressField(idx, "country", e.target.value)}
                  />
                </div>
              </div>
              {form.addresses.length > 1 && (
                <button
                  type="button"
                  className="btn-danger-text"
                  style={{ marginTop: 8, fontSize: 13 }}
                  onClick={() => removeAddress(idx)}
                >
                  Remove this address
                </button>
              )}
            </div>
          ))}
          <button type="button" className="btn btn-ghost" onClick={addAddress}>
            + Add another address
          </button>

          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? "Saving…" : isEdit ? "Save changes" : "Create user"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
