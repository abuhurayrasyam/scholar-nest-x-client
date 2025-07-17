import React from "react";
import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import Loading from "../../../../components/Loading";

const MyApplicationDetails = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();

  const { data: app, isLoading } = useQuery({
    queryKey: ["my-application", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/application/${id}/own`);
      return res.data;
    },
  });

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-48">
        <Loading />
      </div>
    );

  if (!app) {
    return (
      <p className="max-w-md mx-auto mt-10 px-4 py-3 bg-red-100 text-red-700 font-semibold rounded-lg shadow-md text-center text-base border border-red-300">
        Application not found.
      </p>
    );
  }

  return (
    <div className="max-w-4xl mx-auto mt-10 px-4 sm:px-6 lg:px-8 pb-10">
      <h2 className="text-xl md:text-2xl lg:text-3xl font-bold mb-8 text-primary text-center tracking-wide">
        Application Details
      </h2>

      <div className="flex justify-center mb-8">
        <img
          src={app.photo}
          alt="Applicant"
          className="w-36 h-36 rounded-md object-cover border-2 border-primary"
        />
      </div>

      <section className="mb-8">
        <h3 className="text-lg font-semibold mb-3 border-b border-gray-300 pb-1">
          Operational Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-gray-800 text-sm font-medium">
          <p>
            <span className="font-semibold text-blue-700">Name:</span> {app.applicantName}
          </p>
          <p>
            <span className="font-semibold text-indigo-700">Email:</span> {app.applicantEmail}
          </p>
          <p>
            <span className="font-semibold text-purple-700">Phone:</span> {app.phone}
          </p>
          <p>
            <span className="font-semibold text-pink-700">Gender:</span> {app.gender}
          </p>
          <p>
            <span className="font-semibold text-green-700">Country:</span> {app.country}
          </p>
          <p>
            <span className="font-semibold text-yellow-700">District:</span> {app.district}
          </p>
          <p>
            <span className="font-semibold text-red-700">Village:</span> {app.village}
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h3 className="text-lg font-semibold mb-3 border-b border-gray-300 pb-1">
          Educational Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-gray-800 text-sm font-medium">
          <p>
            <span className="font-semibold text-blue-600">SSC Result:</span> {app.sscResult}
          </p>
          <p>
            <span className="font-semibold text-indigo-600">HSC Result:</span> {app.hscResult}
          </p>
          <p>
            <span className="font-semibold text-purple-600">Study Gap:</span>{" "}
            {app.studyGap || "None"}
          </p>
          <p>
            <span className="font-semibold text-pink-600">Degree:</span> {app.degree}
          </p>
          <p>
            <span className="font-semibold text-green-600">University:</span> {app.universityName}
          </p>
          <p>
            <span className="font-semibold text-yellow-600">Scholarship:</span> {app.scholarshipName}
          </p>
          <p>
            <span className="font-semibold text-red-600">Category:</span> {app.scholarshipCategory}
          </p>
          <p>
            <span className="font-semibold text-teal-600">Subject:</span> {app.subjectCategory}
          </p>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-3 border-b border-gray-300 pb-1">
          Fees, Status & Dates
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-gray-800 text-sm font-medium">
          <p>
            <span className="font-semibold text-blue-800">Application Fee:</span> ৳{app.applicationFees}
          </p>
          <p>
            <span className="font-semibold text-indigo-800">Service Charge:</span> ৳{app.serviceCharge}
          </p>
          <p>
            <span className="font-semibold text-purple-800">Payment Status:</span>{" "}
            <span
              className={`badge ${
                app.payment_status === "paid" ? "badge-success" : "badge-error"
              } capitalize`}
            >
              {app.payment_status}
            </span>
          </p>
          <p>
            <span className="font-semibold text-pink-800">Status:</span>{" "}
            <span
              className={`badge ml-2 capitalize ${
                app.applicationStatus === "pending"
                  ? "badge-warning"
                  : app.applicationStatus === "processing"
                  ? "badge-info"
                  : app.applicationStatus === "completed"
                  ? "badge-success"
                  : app.applicationStatus === "cancelled"
                  ? "badge-neutral"
                  : app.applicationStatus === "rejected"
                  ? "badge-error"
                  : "badge-secondary"
              }`}
            >
              {app.applicationStatus}
            </span>
          </p>
          <p>
            <span className="font-semibold text-green-800">Applied At:</span>{" "}
            {new Date(app.appliedAt).toLocaleString()}
          </p>
          {app.updatedAt && (
            <p>
              <span className="font-semibold text-yellow-800">Updated At:</span>{" "}
              {new Date(app.updatedAt).toLocaleString()}
            </p>
          )}
          {app.cancelledAt && (
            <p>
              <span className="font-semibold text-red-800">Cancelled At:</span>{" "}
              {new Date(app.cancelledAt).toLocaleString()}
            </p>
          )}
        </div>
      </section>
    </div>
  );
};

export default MyApplicationDetails;