import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import { FaUniversity, FaMoneyBillWave } from "react-icons/fa";
import Loading from "../Loading";
import axios from "axios";

const TopScholarships = () => {
  const { data: scholarships = [], isLoading } = useQuery({
    queryKey: ["top-scholarships"],
    queryFn: async () => {
      const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/top-scholarships`);
      return res.data;
    },
  });

  if (isLoading) return <Loading />;

  return (
    <div className="py-12 bg-gradient-to-br from-sky-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-primary mb-8">
          🎓 Top Scholarships for You
        </h2>

        {scholarships.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">No top scholarships available at the moment.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {scholarships.map((s) => (
              <div
                key={s._id}
                className="bg-white shadow-md hover:shadow-xl p-5 rounded-xl border border-gray-100 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={s.logo}
                      alt={s.universityName}
                      className="w-14 h-14 object-cover rounded-full border"
                    />
                    <div>
                      <h3 className="text-xl font-semibold text-primary">{s.scholarshipName}</h3>
                      <p className="text-sm text-gray-500">{s.universityName}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-2 flex items-center gap-2">
                    <FaUniversity className="text-blue-500" />
                    {s.degree} - {s.subjectCategory}
                  </p>
                  <p className="text-gray-600 mb-2 flex items-center gap-2">
                    <FaMoneyBillWave className="text-green-500" />
                    Application Fee:{" "}
                    <span className="font-semibold text-gray-800">
                      ${s.applicationFees || "N/A"}
                    </span>
                  </p>
                  <p className="text-sm text-gray-500 mb-4">
                    Deadline:{" "}
                    <span className="font-medium">
                      {new Date(s.deadline).toLocaleDateString()}
                    </span>
                  </p>
                </div>

                <Link
                  to={`/all-scholarship/${s._id}`}
                  className="btn btn-sm btn-outline btn-primary w-full mt-3"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-10">
          <Link to="/all-scholarship" className="btn btn-primary px-6">
            View All Scholarships
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TopScholarships;
