import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import {
  FaUniversity,
  FaMoneyBillWave,
  FaRegClock,
  FaMapMarkerAlt,
  FaStar,
} from "react-icons/fa";
import axios from "axios";
import Loading from "../Loading";

const fetchTopScholarships = async () => {
  const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/top-scholarships`);
  return res.data;
};

const fetchAvgRating = async (scholarshipId) => {
  try {
    const res = await axios.get(
      `${import.meta.env.VITE_API_BASE_URL}/reviews/average-rating/${scholarshipId}`
    );
    return res.data.averageRating || 0;
  } catch {
    return 0;
  }
};

const TopScholarships = () => {
  const { data: scholarships = [], isLoading } = useQuery({
    queryKey: ["top-scholarships"],
    queryFn: fetchTopScholarships,
  });

  console.log(scholarships)

  if (isLoading) return <Loading />;

  return (
    <div className="pt-22 pb-10 bg-base-100">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-primary mb-8">
          Top Scholarships for You
        </h2>

        {scholarships.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">
            No top scholarships available at the moment.
          </p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 w-11/12 mx-auto">
            {scholarships.map((scholarship) => (
              <ScholarshipCard key={scholarship._id} scholarship={scholarship} />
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

const ScholarshipCard = ({ scholarship }) => {
  const {
    _id,
    logo,
    universityName,
    scholarshipName,
    degree,
    subjectCategory,
    city,
    country,
    deadline,
    applicationFees,
  } = scholarship;

  const { data: avgRating = 0, isLoading } = useQuery({
    queryKey: ["average-rating", _id],
    queryFn: () => fetchAvgRating(_id),
  });

  return (
    <div className="bg-white shadow-md hover:shadow-xl p-5 rounded-xl border border-gray-100 transition-all duration-300 flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-4 mb-4">
          <img
            src={logo}
            alt={universityName}
            className="w-14 h-14 object-cover rounded-full border"
          />
          <div>
            <h3 className="text-xl font-semibold text-primary">{scholarshipName}</h3>
            <p className="text-sm text-gray-500">{universityName}</p>
          </div>
        </div>

        <p className="text-gray-600 mb-2 flex items-center gap-2">
          <FaUniversity className="text-blue-500" />
          {degree} - {subjectCategory}
        </p>

        <p className="text-gray-600 mb-2 flex items-center gap-2">
          <FaMapMarkerAlt className="text-red-500" />
          {city}, {country}
        </p>

        <p className="text-gray-600 mb-2 flex items-center gap-2">
          <FaRegClock className="text-gray-500" />
          Deadline:{" "}
          <span className="font-medium">{new Date(deadline).toLocaleDateString()}</span>
        </p>

        <p className="text-gray-600 mb-2 flex items-center gap-2">
          <FaMoneyBillWave className="text-green-500" />
          Application Fee:{" "}
          <span className="font-semibold text-gray-800">
            ${applicationFees || "N/A"}
          </span>
        </p>

        <p className="text-warning mb-2 flex items-center gap-2">
          <FaStar />
          {isLoading ? "Loading..." : `Rating: ${avgRating.toFixed(1)}`}
        </p>
      </div>

      <Link
        to={`/all-scholarship/${_id}`}
        className="btn btn-sm btn-outline btn-primary w-full mt-3"
      >
        View Details
      </Link>
    </div>
  );
};

export default TopScholarships;