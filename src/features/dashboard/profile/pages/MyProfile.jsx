import React, { useContext } from "react";
import { FaUserCircle, FaCalendarAlt, FaSignInAlt } from "react-icons/fa";
import { useQuery } from "@tanstack/react-query";
import { AuthContext } from "../../../../contexts/AuthContext/AuthContext";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import Loading from "../../../../components/Loading";

const MyProfile = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();

  const {
    data: dbUser,
    isLoading,
  } = useQuery({
    enabled: !!user?.email,
    queryKey: ["userProfile", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/users/${user.email}`);
      return res.data;
    },
  });

  if (isLoading) {
    return <Loading />;
  }

  if (!dbUser) {
    return (
      <p className="text-center mt-10 text-red-600 font-semibold text-base">
        User profile not found.
      </p>
    );
  }

  const createdDate = new Date(dbUser.created_at).toLocaleString();
  const lastLogin = new Date(dbUser.last_sign_in).toLocaleString();

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6">
      <h2 className="text-2xl font-bold text-center text-primary mb-8 tracking-wide">
        My Profile
      </h2>

      <div className="flex flex-col items-center gap-4">
        <img
          src={dbUser?.image}
          alt="User"
          className="w-32 h-32 rounded-full object-cover border-4 border-primary shadow-md"
        />
        <h3 className="text-xl font-semibold text-gray-800">{dbUser?.name}</h3>
        <p className="text-sm text-gray-500">{dbUser?.email}</p>
        {dbUser?.role !== "user" && (
          <p className="badge badge-accent capitalize mt-1">Role: {dbUser?.role}</p>
        )}
      </div>

      <div className="mt-8 bg-white rounded-lg shadow p-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
        <div className="flex items-center gap-3">
          <FaUserCircle className="text-primary text-lg" />
          <span className="font-medium text-gray-700">
            Name: <span className="text-gray-900">{dbUser?.name}</span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <FaCalendarAlt className="text-primary text-lg" />
          <span className="font-medium text-gray-700">
            Account Created: <span className="text-gray-900">{createdDate}</span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <FaSignInAlt className="text-primary text-lg" />
          <span className="font-medium text-gray-700">
            Last Login: <span className="text-gray-900">{lastLogin}</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;