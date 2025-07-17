import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { FaEye, FaCommentDots, FaTimes } from "react-icons/fa";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import AppliedDetailsModal from "../components/AppliedDetailsModal";
import FeedbackModal from "../components/FeedbackModal";
import Loading from "../../../../components/Loading";
import useDocumentTitle from "../../../../hooks/useDocumentTitle";

const AllAppliedScholarships = () => {
  useDocumentTitle("ScholarNestX | All Applied Scholarships");
  const axiosSecure = useAxiosSecure();
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [sortBy, setSortBy] = useState("appliedAt");

  const {
    data: applications,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["all-applied-scholarships"],
    queryFn: async () => {
      const res = await axiosSecure.get("/applications");
      return res.data.applications;
    },
  });

  const openDetails = (app) => {
    setSelectedApplication(app);
    setIsDetailsOpen(true);
  };

  const openFeedback = (app) => {
    setSelectedApplication(app);
    setIsFeedbackOpen(true);
  };

  const handleCancel = async (app) => {
    const confirmed = await Swal.fire({
      title: "Reject Application?",
      text: "This action will mark the application as rejected.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, reject it",
      cancelButtonText: "No",
    });

    if (!confirmed.isConfirmed) return;

    try {
      await axiosSecure.put(`/application/${app._id}/reject`);
      Swal.fire("Rejected", "Application has been marked as rejected.", "success");
      refetch();
    } catch (error) {
      Swal.fire("Error", "Failed to reject application.", error);
    }
  };

  useEffect(() => {
        window.scrollTo(0, 0);
  }, []);

  if (isLoading) return <Loading />;

  const sortedApps = [...applications]?.sort((a, b) => {
    if (sortBy === "appliedAt") {
      return new Date(b.appliedAt) - new Date(a.appliedAt);
    } else if (sortBy === "deadline") {
      return new Date(a.scholarshipDeadline) - new Date(b.scholarshipDeadline);
    } else {
      return 0;
    }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-6 text-primary">
        Manage Applied Applications
      </h1>

      <div className="flex justify-center mb-6">
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="select select-bordered w-full max-w-xs"
        >
          <option value="appliedAt">Sort by Applied Date (Newest)</option>
          <option value="deadline">Sort by Scholarship Deadline (Soonest)</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead className="bg-primary text-white">
            <tr>
              <th>Applicant</th>
              <th>University</th>
              <th>Degree</th>
              <th>Status</th>
              <th>Applied Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedApps?.map((app) => (
              <tr key={app._id}>
                <td>{app.applicantName || "N/A"}</td>
                <td>{app.universityName}</td>
                <td>{app.degree}</td>
                <td>
                  <span
                    className={`badge ${
                      app.applicationStatus === "completed"
                        ? "badge-success"
                        : app.applicationStatus === "processing"
                        ? "badge-warning"
                        : app.applicationStatus === "rejected"
                        ? "badge-error"
                        : "badge-info"
                    }`}
                  >
                    {app.applicationStatus
                      ? app.applicationStatus.charAt(0).toUpperCase() + app.applicationStatus.slice(1)
                      : "Pending"}
                  </span>
                </td>
                <td>{new Date(app.appliedAt).toLocaleDateString()}</td>
                <td className="flex gap-2">
                  <button
                    title="Details"
                    className="btn btn-sm btn-info btn-outline"
                    onClick={() => openDetails(app)}
                  >
                    <FaEye />
                  </button>
                  <button
                    title="Feedback"
                    className="btn btn-sm btn-warning btn-outline"
                    onClick={() => openFeedback(app)}
                  >
                    <FaCommentDots />
                  </button>
                  <button
                    title="Reject"
                    className="btn btn-sm btn-error btn-outline"
                    onClick={() => handleCancel(app)}
                  >
                    <FaTimes />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AppliedDetailsModal
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        application={selectedApplication}
      />

      <FeedbackModal
        isOpen={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
        application={selectedApplication}
        onFeedbackSubmit={refetch}
      />
    </div>
  );
};

export default AllAppliedScholarships;
