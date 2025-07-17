import React, { useState, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { FaTrash, FaExclamationCircle } from "react-icons/fa";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import Loading from "../../../../components/Loading";
import useDocumentTitle from "../../../../hooks/useDocumentTitle";

const ManageUsers = () => {
  useDocumentTitle("ScholarNestX | Manage Users");
  const axiosSecure = useAxiosSecure();
  const [roleFilter, setRoleFilter] = useState("all");
  const [openDropdownId, setOpenDropdownId] = useState(null);

  const dropdownRefs = useRef({});

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (openDropdownId && dropdownRefs.current[openDropdownId]) {
        if (!dropdownRefs.current[openDropdownId].contains(event.target)) {
          setOpenDropdownId(null);
        }
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openDropdownId]);

  const {
    data: users = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["all-users"],
    queryFn: async () => {
      const res = await axiosSecure.get("/users");
      return res.data;
    },
  });

  const handleRoleChange = async (userId, newRole) => {
    try {
      await axiosSecure.patch(`/users/${userId}/role`, { role: newRole });
      Swal.fire("Updated", `User role changed to ${newRole}`, "success");
      refetch();
      setOpenDropdownId(null);
    } catch (err) {
      Swal.fire("Error", "Failed to update role", err);
    }
  };

  const handleDelete = async (userId) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    });

    if (confirm.isConfirmed) {
      try {
        await axiosSecure.delete(`/users/${userId}`);
        Swal.fire("Deleted!", "User has been removed.", "success");
        refetch();
      } catch {
        Swal.fire("Error", "Failed to delete user.", "error");
      }
    }
  };

  const filteredUsers = roleFilter === "all"
    ? users
    : users.filter((u) => u.role === roleFilter);


  useEffect(() => {
        window.scrollTo(0, 0);
  }, []);

  if (isLoading) return <Loading />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-primary">Manage Users</h2>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="select select-bordered max-w-xs"
          aria-label="Filter users by role"
        >
          <option value="all">All Roles</option>
          <option value="user">User</option>
          <option value="moderator">Moderator</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {filteredUsers.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center text-gray-600 space-y-4">
          <FaExclamationCircle className="text-6xl text-red-400 animate-pulse" />
          <p className="text-xl font-semibold">
            {roleFilter === "all" && "No users found."}
            {roleFilter === "user" && "No users with role User found."}
            {roleFilter === "moderator" && "No moderators found."}
            {roleFilter === "admin" && "No admins found."}
          </p>
          <p className="text-sm text-gray-400">Try changing the filter or add new users.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg shadow-lg border border-gray-200">
          <table className="table table-zebra w-full">
            <thead className="bg-primary text-white">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th className="text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user._id}>
                  <td>{user.name || "N/A"}</td>
                  <td>{user.email}</td>
                  <td className="relative" ref={(el) => (dropdownRefs.current[user._id] = el)}>
                    <button
                      onClick={() => setOpenDropdownId(openDropdownId === user._id ? null : user._id)}
                      className="btn btn-sm btn-outline w-24 text-left flex justify-between items-center"
                      aria-haspopup="listbox"
                      aria-expanded={openDropdownId === user._id}
                      aria-label={`Change role for ${user.name || user.email}`}
                    >
                      {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                      <svg
                        className="w-4 h-4 ml-2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {openDropdownId === user._id && (
                      <ul
                        role="listbox"
                        tabIndex={-1}
                        className="absolute z-10 mt-1 w-28 bg-base-100 rounded-md shadow-lg border border-gray-300"
                      >
                        {user.role !== "user" && (
                          <li>
                            <button
                              className="w-full text-left px-3 py-2 hover:bg-primary hover:text-white rounded-t-md"
                              onClick={() => handleRoleChange(user._id, "user")}
                            >
                              User
                            </button>
                          </li>
                        )}
                        {user.role !== "moderator" && (
                          <li>
                            <button
                              className="w-full text-left px-3 py-2 hover:bg-primary hover:text-white"
                              onClick={() => handleRoleChange(user._id, "moderator")}
                            >
                              Moderator
                            </button>
                          </li>
                        )}
                        {user.role !== "admin" && (
                          <li>
                            <button
                              className="w-full text-left px-3 py-2 hover:bg-primary hover:text-white rounded-b-md"
                              onClick={() => handleRoleChange(user._id, "admin")}
                            >
                              Admin
                            </button>
                          </li>
                        )}
                      </ul>
                    )}
                  </td>
                  <td className="text-center">
                    <button
                      onClick={() => handleDelete(user._id)}
                      className="btn btn-sm btn-outline btn-error"
                      aria-label={`Delete user ${user.name || user.email}`}
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageUsers;