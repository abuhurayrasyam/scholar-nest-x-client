import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { FaEdit, FaEye, FaTrash } from "react-icons/fa";
import Loading from "../../../../components/Loading";
import EditScholarshipModal from "../components/EditScholarshipModal";
import ScholarshipDetailsModal from "../components/ScholarshipDetailsModal";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import axios from "axios";
import useDocumentTitle from "../../../../hooks/useDocumentTitle";

const ManageScholarships = () => {
  useDocumentTitle("ScholarNestX | Manage Scholarships");
  const axiosSecure = useAxiosSecure();
  const [editingScholarship, setEditingScholarship] = useState(null);
  const [detailsData, setDetailsData] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const {
    data: scholarshipsData,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["all-scholarships"],
    queryFn: async () => {
      const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/scholarships`);
      return res.data.scholarships;
    },
  });

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (confirm.isConfirmed) {
      await axiosSecure.delete(`/scholarship/${id}`);
      Swal.fire("Deleted!", "Scholarship has been deleted.", "success");
      refetch();
    }
  };

  const handleViewDetails = async (id) => {
    try {
      const res = await axiosSecure.get(`/scholarship/${id}`);
      setDetailsData(res.data);
      setShowDetailsModal(true);
    } catch (err) {
      Swal.fire("Error", "Failed to fetch details", err);
    }
  };

  useEffect(() => {
        window.scrollTo(0, 0);
  }, []);

  if (isLoading) return <Loading />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-center text-primary mb-6">Manage Scholarships</h2>

      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead className="bg-primary text-white">
            <tr>
              <th>Scholarship</th>
              <th>University</th>
              <th>Subject</th>
              <th>Degree</th>
              <th>Fees</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {scholarshipsData.map((s) => (
              <tr key={s._id}>
                <td>{s.scholarshipName}</td>
                <td>{s.universityName}</td>
                <td>{s.subjectCategory}</td>
                <td>{s.degree}</td>
                <td>{s.applicationFees}</td>
                <td className="flex gap-2">
                  <button
                    className="btn btn-sm btn-outline btn-info"
                    onClick={() => handleViewDetails(s._id)}
                  >
                    <FaEye />
                  </button>
                  <button
                    className="btn btn-sm btn-outline btn-warning"
                    onClick={() => setEditingScholarship(s)}
                  >
                    <FaEdit />
                  </button>
                  <button
                    className="btn btn-sm btn-outline btn-error"
                    onClick={() => handleDelete(s._id)}
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <EditScholarshipModal
        isOpen={editingScholarship !== null}
        scholarship={editingScholarship}
        onClose={() => setEditingScholarship(null)}
        refetch={refetch}
      />

      <ScholarshipDetailsModal
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        data={detailsData}
      />
    </div>
  );
};

export default ManageScholarships;