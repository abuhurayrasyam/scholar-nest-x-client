import React, { useContext, useEffect } from "react";
import { FaUserCircle, FaCalendarAlt, FaSignInAlt, FaEnvelope, FaUserTag } from "react-icons/fa";
import { useQuery } from "@tanstack/react-query";
import { AuthContext } from "../../../../contexts/AuthContext/AuthContext";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import Loading from "../../../../components/Loading";
import useDocumentTitle from "../../../../hooks/useDocumentTitle";

const MyProfile = () => {
  useDocumentTitle("ScholarNestX | My Profile");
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

  useEffect(() => {
        window.scrollTo(0, 0);
  }, []);

  if (isLoading) {
    return <Loading />;
  }

  if (!dbUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full text-center">
          <h2 className="text-2xl font-bold text-primary mb-4">Profile Not Found</h2>
          <p className="text-red-600 font-medium">
            We couldn't find your profile information. Please try again later.
          </p>
        </div>
      </div>
    );
  }

  const createdDate = new Date(dbUser.created_at).toLocaleString();
  const lastLogin = new Date(dbUser.last_sign_in).toLocaleString();
  const shouldShowRole = dbUser?.role && !['user', 'student'].includes(dbUser.role.toLowerCase());

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-extrabold text-primary tracking-tight sm:text-4xl">
          My Profile
        </h2>
        <p className="mt-2 text-lg text-gray-600 max-w-md mx-auto">
          Your personal account information and activity
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">

        <div className="bg-gradient-to-r from-primary to-secondary p-6 sm:p-8 text-center">
          <div className="relative mx-auto w-32 h-32 rounded-full border-4 border-white shadow-lg mb-4">
            <img
              src={dbUser?.image || "https://via.placeholder.com/150"}
              alt="User"
              className="w-full h-full rounded-full object-cover"
              onError={(e) => {
                e.target.src = "https://via.placeholder.com/150";
              }}
            />
            {shouldShowRole && (
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-accent text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                {dbUser?.role.toUpperCase()}
              </div>
            )}
          </div>
          <h3 className="text-2xl font-bold text-white">{dbUser?.name}</h3>
          <p className="text-white/90 mt-1">{dbUser?.email}</p>
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="space-y-6">
            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
              <div className="bg-primary/10 p-3 rounded-lg text-primary">
                <FaUserCircle className="text-xl" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Full Name</h4>
                <p className="text-lg font-medium text-gray-900 mt-1">{dbUser?.name}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
              <div className="bg-primary/10 p-3 rounded-lg text-primary">
                <FaEnvelope className="text-xl" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Email Address</h4>
                <p className="text-lg font-medium text-gray-900 mt-1">{dbUser?.email}</p>
              </div>
            </div>

            {shouldShowRole && (
              <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="bg-primary/10 p-3 rounded-lg text-primary">
                  <FaUserTag className="text-xl" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Account Role</h4>
                  <p className="text-lg font-medium text-gray-900 mt-1 capitalize">{dbUser?.role}</p>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
              <div className="bg-primary/10 p-3 rounded-lg text-primary">
                <FaCalendarAlt className="text-xl" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Account Created</h4>
                <p className="text-lg font-medium text-gray-900 mt-1">{createdDate}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
              <div className="bg-primary/10 p-3 rounded-lg text-primary">
                <FaSignInAlt className="text-xl" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Last Login</h4>
                <p className="text-lg font-medium text-gray-900 mt-1">{lastLogin}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;