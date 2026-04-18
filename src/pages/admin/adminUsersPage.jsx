import axios from "axios";
import { useEffect, useState } from "react";
import LoadingAnimation from "../../components/loadingAnimation";
import toast from "react-hot-toast";

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setLoading(true);

    axios
      .get(`${import.meta.env.VITE_API_URL}/users/all/${pageSize}/${pageNumber}`, {
        headers: { Authorization: "Bearer " + token },
      })
      .then((res) => {
        setUsers(res.data.users || []);
        setTotalPages(res.data.totalPages || 0);
      })
      .catch(() => toast.error("Failed to load users"))
      .finally(() => setLoading(false));
  }, [pageNumber, pageSize, refreshKey]);

  function toggleBlock(user) {
    axios
      .post(
        import.meta.env.VITE_API_URL + "/users/toggle-block",
        { email: user.email },
        { headers: { Authorization: "Bearer " + localStorage.getItem("token") } }
      )
      .then((res) => {
        toast.success(res.data.message);
        setRefreshKey((k) => k + 1);
      })
      .catch((err) => toast.error(err?.response?.data?.message || "Failed to update user status"));
  }

  function toggleRole(user) {
    axios
      .post(
        import.meta.env.VITE_API_URL + "/users/toggle-role",
        { email: user.email },
        { headers: { Authorization: "Bearer " + localStorage.getItem("token") } }
      )
      .then((res) => {
        toast.success(res.data.message);
        setRefreshKey((k) => k + 1);
      })
      .catch((err) => toast.error(err?.response?.data?.message || "Failed to update user role"));
  }

  return (
    <div className="w-full h-full bg-accent flex flex-col overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 bg-secondary text-white border-b border-secondary/20">
        <h2 className="text-2xl font-black">Users</h2>
        <p className="text-white/80 text-sm mt-1">
          Block/unblock users and manage admin access.
        </p>
      </div>

      {/* Table */}
      <div className="flex-1 min-h-0 p-4">
        {loading ? (
          <div className="w-full h-full flex justify-center items-center">
            <LoadingAnimation />
          </div>
        ) : (
          <div className="w-full h-full bg-white rounded-2xl shadow-sm border border-secondary/10 overflow-hidden">
            <div className="w-full h-full overflow-auto">
              <table className="min-w-[1200px] w-full text-sm">
                <thead className="sticky top-0 z-10 bg-accent border-b border-secondary/10">
                  <tr>
                    <th className="px-5 py-4 text-center text-xs font-black uppercase tracking-wide text-secondary/70 w-[110px]">
                      Image
                    </th>
                    <th className="px-5 py-4 text-center text-xs font-black uppercase tracking-wide text-secondary/70 w-[320px]">
                      Email
                    </th>
                    <th className="px-5 py-4 text-center text-xs font-black uppercase tracking-wide text-secondary/70 w-[140px]">
                      First Name
                    </th>
                    <th className="px-5 py-4 text-center text-xs font-black uppercase tracking-wide text-secondary/70 w-[140px]">
                      Last Name
                    </th>
                    <th className="px-5 py-4 text-center text-xs font-black uppercase tracking-wide text-secondary/70 w-[120px]">
                      Role
                    </th>
                    <th className="px-5 py-4 text-center text-xs font-black uppercase tracking-wide text-secondary/70 w-[170px]">
                      Email Verification
                    </th>
                    <th className="px-5 py-4 text-center text-xs font-black uppercase tracking-wide text-secondary/70 w-[150px]">
                      Account Status
                    </th>
                    <th className="px-5 py-4 text-center text-xs font-black uppercase tracking-wide text-secondary/70 w-[130px]">
                      Block
                    </th>
                    <th className="px-5 py-4 text-center text-xs font-black uppercase tracking-wide text-secondary/70 w-[150px]">
                      Role Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-secondary/10">
                  {users.map((u, idx) => (
                    <tr
                      key={u.email}
                      className={idx % 2 === 0 ? "bg-white" : "bg-secondary/[0.02]"}
                    >
                      <td className="px-5 py-4 text-center">
                        <img
                          referrerPolicy="no-referrer"
                          src={
                            u.image ||
                            "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
                          }
                          alt={u.firstName || "User"}
                          className="w-[52px] h-[52px] object-cover rounded-full mx-auto border border-secondary/10 bg-accent"
                          onError={(e) => {
                            e.currentTarget.src =
                              "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png";
                          }}
                        />
                      </td>

                      <td className="px-5 py-4 text-center text-secondary font-semibold">
                        {u.email}
                      </td>
                      <td className="px-5 py-4 text-center text-secondary">{u.firstName}</td>
                      <td className="px-5 py-4 text-center text-secondary">{u.lastName}</td>

                      <td className="px-5 py-4 text-center">
                        <span className="inline-flex items-center rounded-full bg-primary/15 px-3 py-1 text-xs font-black text-secondary border border-secondary/10">
                          {u.role}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-center">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-black border ${
                            u.isEmailVerified
                              ? "bg-blue-50 text-blue-700 border-blue-200"
                              : "bg-gray-100 text-gray-700 border-gray-200"
                          }`}
                        >
                          {u.isEmailVerified ? "Verified" : "Not Verified"}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-center">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-black border ${
                            u.isBlocked
                              ? "bg-red-50 text-red-700 border-red-200"
                              : "bg-green-50 text-green-700 border-green-200"
                          }`}
                        >
                          {u.isBlocked ? "Blocked" : "Active"}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-center">
                        <button
                          className={`h-10 px-4 rounded-xl text-white font-black transition ${
                            u.isBlocked
                              ? "bg-green-600 hover:bg-green-700"
                              : "bg-red-500 hover:bg-red-600"
                          }`}
                          onClick={() => toggleBlock(u)}
                        >
                          {u.isBlocked ? "Unblock" : "Block"}
                        </button>
                      </td>

                      <td className="px-5 py-4 text-center">
                        <button
                          className={`h-10 px-4 rounded-xl text-white font-black transition ${
                            u.role === "admin"
                              ? "bg-gray-600 hover:bg-gray-700"
                              : "bg-secondary hover:opacity-90"
                          }`}
                          onClick={() => toggleRole(u)}
                        >
                          {u.role === "admin" ? "Make User" : "Make Admin"}
                        </button>
                      </td>
                    </tr>
                  ))}

                  {users.length === 0 && (
                    <tr>
                      <td colSpan={9} className="px-5 py-14 text-center text-secondary/60">
                        No users found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="p-4 border-t border-secondary/10 flex items-center justify-between gap-3 flex-wrap">
              <div className="text-sm font-semibold text-secondary/70">
                Page {pageNumber} of {totalPages}
              </div>

              <div className="flex items-center gap-2">
                <button
                  className="h-10 px-4 rounded-xl bg-white border border-secondary/15 text-secondary font-black disabled:opacity-50"
                  disabled={pageNumber <= 1}
                  onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
                >
                  Prev
                </button>

                <button
                  className="h-10 px-4 rounded-xl bg-secondary text-white font-black hover:opacity-90 disabled:opacity-50"
                  disabled={pageNumber >= totalPages}
                  onClick={() => setPageNumber((p) => p + 1)}
                >
                  Next
                </button>

                <select
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(parseInt(e.target.value, 10));
                    setPageNumber(1);
                  }}
                  className="h-10 rounded-xl border border-secondary/15 px-3 outline-none bg-white text-secondary font-bold"
                >
                  <option value={10}>10 / page</option>
                  <option value={20}>20 / page</option>
                  <option value={50}>50 / page</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}