import { useEffect, useState, useCallback } from "react";
import { getUsers, createUser, updateUser, deleteUser } from "./api/client";
import UserTable from "./components/UserTable";
import UserModal from "./components/UserModal";
import ConfirmDialog from "./components/ConfirmDialog";
import Pagination from "./components/Pagination";

const PER_PAGE = 8;

export default function App() {
  const [users, setUsers] = useState([]);
  const [meta, setMeta] = useState({ current_page: 1, last_page: 1, total: 0, per_page: PER_PAGE });
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [modalUser, setModalUser] = useState(undefined); // undefined = closed, null = create, object = edit
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast] = useState("");
  const [error, setError] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await getUsers({ search, page, per_page: PER_PAGE });
      const payload = res.data;
      setUsers(payload.data?.data ?? payload.data ?? []);
      setMeta({
        current_page: payload.data?.current_page ?? 1,
        last_page: payload.data?.last_page ?? 1,
        total: payload.data?.total ?? 0,
        per_page: payload.data?.per_page ?? PER_PAGE,
      });
    } catch (err) {
      setError(
        "Couldn't reach the API. Make sure the Laravel backend is running at http://localhost:8000"
      );
    } finally {
      setLoading(false);
    }
  }, [search, page]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  useEffect(() => {
    setPage(1);
  }, [search]);

  const handleSubmit = async (form) => {
    setSubmitting(true);
    try {
      if (modalUser) {
        await updateUser(modalUser.id, form);
        showToast("User updated");
      } else {
        await createUser(form);
        showToast("User created");
      }
      setModalUser(undefined);
      fetchUsers();
    } catch (err) {
      showToast(err.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteUser(deleteTarget.id);
      showToast("User deleted");
      setDeleteTarget(null);
      fetchUsers();
    } catch (err) {
      showToast(err.response?.data?.message || "Couldn't delete user");
    }
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <span className="eyebrow">User management</span>
          <h1>Directory</h1>
        </div>
        <button className="btn btn-primary" onClick={() => setModalUser(null)}>
          + Add user
        </button>
      </header>

      <div className="toolbar">
        <div className="search-box">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
            <path d="M21 21l-4.3-4.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            placeholder="Search by name…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span className="result-count">{meta.total} total users</span>
      </div>

      {error ? (
        <div className="card">
          <div className="empty-state">
            <h3>Connection issue</h3>
            <p>{error}</p>
          </div>
        </div>
      ) : (
        <>
          <UserTable
            users={users}
            loading={loading}
            onEdit={(u) => setModalUser(u)}
            onDelete={(u) => setDeleteTarget(u)}
          />
          <div className="card" style={{ marginTop: -1, boxShadow: "none" }}>
            <Pagination
              currentPage={meta.current_page}
              lastPage={meta.last_page}
              total={meta.total}
              perPage={meta.per_page}
              onChange={setPage}
            />
          </div>
        </>
      )}

      {modalUser !== undefined && (
        <UserModal
          user={modalUser}
          submitting={submitting}
          onClose={() => setModalUser(undefined)}
          onSubmit={handleSubmit}
        />
      )}

      {deleteTarget && (
        <ConfirmDialog
          title="Delete user"
          message={`Remove ${deleteTarget.user_name} from the directory? This can't be undone.`}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={handleDelete}
        />
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
