import { Link } from "react-router";
import { FaRegClock, FaMapMarkerAlt, FaUniversity, FaStar } from "react-icons/fa";

const ScholarshipCard = ({ scholarship }) => {
  const {
    _id,
    logo,
    universityName,
    scholarshipCategory,
    country,
    city,
    deadline,
    subjectCategory,
    applicationFees,
    averageRating = 0,
  } = scholarship;

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
      <img
        src={logo}
        alt={universityName}
        className="w-full h-48 object-cover"
      />
      <div className="p-4 space-y-2">
        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <FaUniversity className="text-primary" /> {universityName}
        </h3>
        <p className="text-sm text-gray-600">{scholarshipCategory} | {subjectCategory}</p>
        <p className="text-sm text-gray-600 flex items-center gap-1">
          <FaMapMarkerAlt /> {city}, {country}
        </p>
        <p className="text-sm text-gray-600 flex items-center gap-1">
          <FaRegClock /> Deadline: {deadline}
        </p>
        <p className="text-sm text-gray-600">Application Fee: ${applicationFees}</p>
        <p className="text-sm text-warning flex items-center gap-1">
          <FaStar /> Rating: {averageRating?.toFixed(1) || "0.0"}
        </p>
        <Link
          to={`/all-scholarship/${_id}`}
          className="mt-2 btn btn-secondary text-white btn-sm"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ScholarshipCard;