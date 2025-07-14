import React from "react";
import { FaCheckCircle, FaTimesCircle, FaStar } from "react-icons/fa";

const ScholarshipDetailsModal = ({ isOpen, onClose, data }) => {
  if (!isOpen || !data) return null;

  const { scholarship, reviews } = data;
  const {
    scholarshipName,
    universityName,
    country,
    city,
    rank,
    subjectCategory,
    scholarshipCategory,
    degree,
    applicationFees,
    serviceCharge,
    tuitionFees,
    deadline,
    logo,
    postDate,
    postedUserEmail,
    updatedAt,
    updatedBy,
  } = scholarship;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-2xl rounded-lg p-6 shadow-lg overflow-y-auto max-h-screen">
        <h3 className="text-2xl font-bold mb-4 text-center text-primary">Scholarship Details</h3>

        <div className="space-y-3">
          <div className="flex justify-center mb-4">
            <img src={logo} alt="University Logo" className="h-20 rounded border" />
          </div>

          <p><strong>Scholarship Name:</strong> {scholarshipName}</p>
          <p><strong>University:</strong> {universityName}</p>
          <p><strong>Location:</strong> {city}, {country}</p>
          <p><strong>World Rank:</strong> {rank}</p>
          <p><strong>Subject Category:</strong> {subjectCategory}</p>
          <p><strong>Scholarship Category:</strong> {scholarshipCategory}</p>
          <p><strong>Degree:</strong> {degree}</p>
          <p><strong>Application Fees:</strong> {applicationFees || "N/A"}</p>
          <p><strong>Service Charge:</strong> {serviceCharge || "N/A"}</p>
          <p><strong>Tuition Fees:</strong> {tuitionFees || "N/A"}</p>
          <p><strong>Deadline:</strong> {deadline}</p>

          <hr className="my-4" />

          <p><strong>Posted By:</strong> {postedUserEmail}</p>
          <p><strong>Posted At:</strong> {new Date(postDate).toLocaleString()}</p>

          <p className="flex items-center gap-2">
            <strong>Updated:</strong>{" "}
            {updatedAt ? (
              <span className="text-green-600 flex items-center gap-1">
                Yes <FaCheckCircle />
              </span>
            ) : (
              <span className="text-red-600 flex items-center gap-1">
                No <FaTimesCircle />
              </span>
            )}
          </p>

          {updatedAt && (
            <>
              <p><strong>Updated At:</strong> {new Date(updatedAt).toLocaleString()}</p>
              <p><strong>Updated By:</strong> {updatedBy}</p>
            </>
          )}

          <p className="pt-2"><strong>Total Reviews:</strong> {reviews?.length || 0}</p>

          {reviews?.length > 0 && (
            <div className="pt-2">
              <h4 className="font-semibold mb-2">Reviews:</h4>
              <ul className="space-y-2">
                {reviews.map((review) => (
                  <li key={review._id} className="bg-gray-100 p-3 rounded">
                    <p className="font-medium">{review.userName}</p>
                    <p className="text-sm text-gray-600">{review.comment}</p>
                    <div className="flex items-center gap-1 text-yellow-500">
                      {[...Array(review.rating)].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex justify-end pt-6">
          <button onClick={onClose} className="btn btn-outline">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScholarshipDetailsModal;