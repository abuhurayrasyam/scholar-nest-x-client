import React from "react";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { FaStar, FaTrash } from "react-icons/fa";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import Loading from "../../../../components/Loading";

const AllReviews = () => {
  const axiosSecure = useAxiosSecure();

  const { data: reviews = [], isLoading, refetch } = useQuery({
    queryKey: ["all-reviews"],
    queryFn: async () => {
      const res = await axiosSecure.get("/reviews");
      return res.data;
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
      try {
        await axiosSecure.delete(`/reviews/${id}`);
        Swal.fire("Deleted!", "Review has been deleted.", "success");
        refetch();
      } catch {
        Swal.fire("Error", "Failed to delete review.", "error");
      }
    }
  };

  if (isLoading) return <Loading />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-primary text-center mb-8">All Reviews</h2>

      {reviews.length === 0 ? (
        <p className="text-center text-gray-500">No reviews available.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review._id}
              className="bg-white shadow rounded-lg p-5 relative hover:shadow-lg transition"
            >
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={review.userImage || "/default-avatar.png"}
                  alt="Reviewer"
                  className="w-12 h-12 rounded-full border"
                />
                <div>
                  <p className="font-semibold text-gray-800">{review.userName}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(review.reviewDate).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="mb-2">
                <p className="font-medium text-primary">
                  University: <span className="text-gray-700">{review.universityName}</span>
                </p>
                <p className="text-sm text-gray-600">
                  Subject: {review.subjectCategory || "N/A"}
                </p>
              </div>

              <div className="flex items-center gap-1 mb-2 text-yellow-500">
                {[...Array(review.rating)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              <p className="text-sm text-gray-700 mb-4">"{review.comment}"</p>

              <button
                onClick={() => handleDelete(review._id)}
                className="btn btn-sm btn-outline btn-error absolute top-3 right-3"
              >
                <FaTrash />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllReviews;