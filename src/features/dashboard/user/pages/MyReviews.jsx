import React, { useContext, useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { FaEdit, FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";
import { AuthContext } from "../../../../contexts/AuthContext/AuthContext";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import Loading from "../../../../components/Loading";
import useDocumentTitle from "../../../../hooks/useDocumentTitle";

const MyReviews = () => {
  useDocumentTitle("ScholarNestX | My Reviews");
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [editingReview, setEditingReview] = useState(null);

  const { data: reviews = [], isLoading } = useQuery({
    queryKey: ["reviews", user.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/my-reviews/${user.email}`);
      return res.data;
    },
    enabled: !!user.email,
  });

  useEffect(() => {
        window.scrollTo(0, 0);
  }, []);

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      await axiosSecure.delete(`/reviews/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["reviews", user.email]);
      Swal.fire("Deleted!", "Your review has been deleted.", "success");
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, updatedReview }) => {
      return await axiosSecure.patch(`/reviews/${id}`, updatedReview);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["reviews", user.email]);
      setEditingReview(null);
      Swal.fire("Updated!", "Review updated successfully", "success");
    },
    onError: () => {
      Swal.fire("Error", "Failed to update review", "error");
    },
  });

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this review?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (confirm.isConfirmed) {
      deleteMutation.mutate(id);
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const { rating, comment } = e.target.elements;

    const updatedReview = {
      rating: parseFloat(rating.value),
      comment: comment.value,
      reviewDate: new Date().toISOString(),
    };

    updateMutation.mutate({
      id: editingReview._id,
      updatedReview,
    });
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-center mb-6 text-primary">
        My Reviews
      </h2>

      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead className="bg-primary text-white text-sm">
            <tr>
              <th>Scholarship</th>
              <th>University</th>
              <th>Rating</th>
              <th>Comment</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {reviews.map((review) => (
              <tr key={review._id}>
                <td>{review.scholarshipName}</td>
                <td>{review.universityName}</td>
                <td>
                  <span className="badge badge-info">{review.rating}</span>
                </td>
                <td className="max-w-xs truncate">{review.comment}</td>
                <td>{new Date(review.reviewDate).toLocaleDateString()}</td>
                <td className="flex gap-2">
                  <button
                    className="btn btn-sm btn-outline btn-warning"
                    onClick={() => setEditingReview(review)}
                  >
                    <FaEdit />
                  </button>
                  <button
                    className="btn btn-sm btn-outline btn-error"
                    onClick={() => handleDelete(review._id)}
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editingReview && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4 text-center">
              Edit Review
            </h3>
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Rating</label>
                <input
                  name="rating"
                  defaultValue={editingReview.rating}
                  type="number"
                  step="0.1"
                  max="5"
                  min="1"
                  className="input input-bordered w-full"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Comment</label>
                <textarea
                  name="comment"
                  defaultValue={editingReview.comment}
                  className="textarea textarea-bordered w-full"
                  rows="3"
                  required
                />
              </div>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  className="btn btn-sm btn-outline"
                  onClick={() => setEditingReview(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-sm btn-primary">
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyReviews;