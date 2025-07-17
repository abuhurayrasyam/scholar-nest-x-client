import React, { useContext, useEffect, useState } from 'react';
import { FaEdit, FaEye, FaTrashAlt, FaStar } from 'react-icons/fa';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import useAxiosSecure from '../../../../hooks/useAxiosSecure';
import { AuthContext } from '../../../../contexts/AuthContext/AuthContext';
import ReviewModal from '../components/ReviewModal';
import Loading from '../../../../components/Loading';
import useDocumentTitle from '../../../../hooks/useDocumentTitle';

const MyApplications = () => {
  useDocumentTitle("ScholarNestX | My Applications");
  const axiosSecure = useAxiosSecure();
  const { user } = useContext(AuthContext);
  const [selectedApp, setSelectedApp] = useState(null);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: applications = [], isLoading } = useQuery({
    queryKey: ['my-applications', user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/my-applications/${user.email}`);
      return res.data;
    },
    onError: () => {
      Swal.fire('Error', 'Failed to load applications', 'error');
    }
  });

  useEffect(() => {
        window.scrollTo(0, 0);
  }, []);

  const handleEdit = (app) => {
    if (app.applicationStatus === 'pending') {
      navigate(`/dashboard/edit-application/${app._id}`);
    } else {
      Swal.fire('Not Allowed', 'You can only edit pending applications.', 'warning');
    }
  };

  const handleCancel = async (id) => {
    const confirm = await Swal.fire({
      title: 'Are you sure?',
      text: 'Do you want to cancel this application?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, cancel it!'
    });

    if (confirm.isConfirmed) {
      await axiosSecure.patch(`/cancel-application/${id}/own`);
      queryClient.invalidateQueries(['my-applications', user?.email]); // refresh data
      Swal.fire('Cancelled', 'Application has been cancelled.', 'success');
    }
  };

  const openReviewModal = (app) => {
    setSelectedApp(app);
    setIsReviewOpen(true);
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div className="overflow-x-auto max-w-7xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-center text-primary mb-6">My Applied Scholarships</h2>

      {applications.length === 0 ? (
        <p className="text-center text-gray-600">No applications found.</p>
      ) : (
        <table className="table table-zebra w-full table-fixed">
          <colgroup>
            <col className="w-24" />
            <col className="w-40" />
            <col className="w-36" />
            <col className="w-28" />
            <col className="w-24" />
            <col className="w-20" />
            <col className="w-20" />
            <col className="w-24" />
            <col className="w-36" />
          </colgroup>

          <thead className="bg-primary text-white text-sm">
            <tr>
              <th>University</th>
              <th>Address</th>
              <th>Feedback</th>
              <th>Subject</th>
              <th>Degree</th>
              <th>Fees</th>
              <th>Charge</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((app) => (
              <tr key={app._id}>
                <td className="truncate">{app.universityName}</td>
                <td className="truncate">{app.country}, {app.district}</td>
                <td className="truncate">{app.feedback || 'N/A'}</td>
                <td>{app.subjectCategory}</td>
                <td>{app.degree}</td>
                <td>৳ {app.applicationFees}</td>
                <td>৳ {app.serviceCharge}</td>
                <td>
                  <span
                    className={`badge text-white capitalize ${
                      app.applicationStatus === 'pending' ? 'badge-warning' :
                      app.applicationStatus === 'processing' ? 'badge-info' :
                      app.applicationStatus === 'completed' ? 'badge-success' :
                      app.applicationStatus === 'cancelled' ? 'badge-neutral' :
                      app.applicationStatus === 'rejected' ? 'badge-error' :
                      'badge-secondary'
                    }`}
                  >
                    {app.applicationStatus}
                  </span>
                </td>
                <td className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => navigate(`/dashboard/my-application/${app._id}`)}
                    className="btn btn-sm btn-outline btn-info"
                  >
                    <FaEye />
                  </button>
                  <button
                    onClick={() => handleEdit(app)}
                    className="btn btn-sm btn-outline btn-warning"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => openReviewModal(app)}
                    className="btn btn-sm btn-outline btn-success"
                  >
                    <FaStar />
                  </button>
                  <button
                    onClick={() => handleCancel(app._id)}
                    className="btn btn-sm btn-outline btn-error"
                  >
                    <FaTrashAlt />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {isReviewOpen && (
        <ReviewModal
          isOpen={isReviewOpen}
          onClose={() => setIsReviewOpen(false)}
          scholarship={selectedApp}
          user={user}
        />
      )}
    </div>
  );
};

export default MyApplications;