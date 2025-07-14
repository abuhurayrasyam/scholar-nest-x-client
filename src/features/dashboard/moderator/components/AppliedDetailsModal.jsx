import React from "react";

const AppliedDetailsModal = ({ isOpen, onClose, application }) => {
  if (!isOpen || !application) return null;

  const {
    applicantName,
    applicantEmail,
    phone,
    gender,
    country,
    district,
    village,
    sscResult,
    hscResult,
    studyGap,
    degree,
    scholarshipName,
    universityName,
    scholarshipCategory,
    subjectCategory,
    applicationStatus,
    appliedAt,
    applicationFees,
    serviceCharge,
    payment_status,
    photo,
    cancelledAt,
    updatedAt,
    deadline
  } = application;

  const status = applicationStatus?.charAt(0).toUpperCase() + applicationStatus?.slice(1);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white max-w-xl w-full rounded-lg p-6 shadow-lg overflow-auto max-h-[80vh]">
        <h2 className="text-xl font-semibold mb-4 text-primary text-center">Application Details</h2>

        <div className="flex justify-center mb-4">
          <img src={photo} alt="Applicant" className="h-24 w-24 rounded-full border shadow" />
        </div>

        <div className="grid grid-cols-2 gap-4 text-gray-800 text-sm">
          <p><strong>Name:</strong> {applicantName}</p>
          <p><strong>Email:</strong> {applicantEmail}</p>
          <p><strong>Phone:</strong> {phone || "N/A"}</p>
          <p><strong>Gender:</strong> {gender || "N/A"}</p>
          <p><strong>Country:</strong> {country}</p>
          <p><strong>District:</strong> {district}</p>
          <p><strong>Village:</strong> {village || "N/A"}</p>
          <p><strong>Study Gap:</strong> {studyGap || "None"}</p>
          <p><strong>SSC Result:</strong> {sscResult}</p>
          <p><strong>HSC Result:</strong> {hscResult}</p>
          <p><strong>Degree:</strong> {degree}</p>
          <p><strong>University:</strong> {universityName}</p>
          <p><strong>Scholarship Name:</strong> {scholarshipName}</p>
          <p><strong>Scholarship Category:</strong> {scholarshipCategory}</p>
          <p><strong>Subject Category:</strong> {subjectCategory}</p>
          <p><strong>Application Fees:</strong> ${applicationFees || 0}</p>
          <p><strong>Service Charge:</strong> ${serviceCharge || 0}</p>
          <p><strong>Deadline:</strong> {deadline}</p>
          <p><strong>Payment Status:</strong> {payment_status?.charAt(0).toUpperCase() + payment_status?.slice(1)}</p>
          <p><strong>Status:</strong> {status}</p>
          <p><strong>Applied At:</strong> {new Date(appliedAt).toLocaleString()}</p>
          {updatedAt && <p><strong>Updated At:</strong> {new Date(updatedAt).toLocaleString()}</p>}
          {cancelledAt && <p><strong>Cancelled At:</strong> {new Date(cancelledAt).toLocaleString()}</p>}
        </div>

        <div className="flex justify-end mt-6">
          <button
            onClick={onClose}
            className="btn btn-outline btn-sm"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default AppliedDetailsModal;