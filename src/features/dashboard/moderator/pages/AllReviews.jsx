import React, { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { FaBookOpen, FaStar, FaTrash, FaUniversity } from "react-icons/fa";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import Loading from "../../../../components/Loading";
import useDocumentTitle from "../../../../hooks/useDocumentTitle";

const AllReviews = () => {
  useDocumentTitle("ScholarNestX | All Reviews");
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

  useEffect(() => {
        window.scrollTo(0, 0);
  }, []);

  if (isLoading) return <Loading />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-primary text-center mb-8">All Reviews</h2>

      {reviews.length === 0 ? (
        <p className="text-center text-gray-500">No reviews available.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-11/12 mx-auto">
          {reviews.map((review) => (
            <div
              key={review._id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden transform hover:-translate-y-1 relative group"
            >
            <div className="bg-gradient-to-r from-primary to-secondary p-4">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img
                    src={review.userImage || "/default-avatar.png"}
                    alt="Reviewer"
                    className="w-14 h-14 rounded-full border-2 border-white shadow-md"
                    onError={(e) => {
                      e.target.src = "/default-avatar.png";
                    }}
                  />
                  <div className="absolute -bottom-2 -right-2 bg-accent text-white text-xs font-bold px-2 py-1 rounded-full">
                    {review.rating}.0
                  </div>
                </div>
                <div>
                  <p className="font-bold text-white">{review.userName}</p>
                  <p className="text-xs text-white/80">
                    {new Date(review.reviewDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5">
              <div className="mb-4">
                <p className="font-semibold text-gray-800 flex items-center gap-2">
                  <FaUniversity className="text-primary" />
                  <span className="text-gray-700">{review.universityName}</span>
                </p>
                <p className="text-sm text-gray-600 mt-1 flex items-center gap-2">
                  <FaBookOpen className="text-primary" />
                  Subject: {review.subjectCategory || "N/A"}
                </p>
              </div>

              <div className="flex items-center gap-1 mb-4 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <FaStar 
                    key={i} 
                    className={i < review.rating ? "text-yellow-400" : "text-gray-300"} 
                  />
                ))}
              </div>

              <div className="relative">
                <div className="absolute -top-3 left-0 text-4xl text-primary/10">"</div>
                <p className="text-gray-700 pl-4 italic">
                  {review.comment.length > 120 
                    ? `${review.comment.substring(0, 120)}...` 
                    : review.comment}
                </p>
                <div className="absolute -bottom-3 right-0 text-4xl text-primary/10">"</div>
              </div>
            </div>

            <button
              onClick={() => handleDelete(review._id)}
              className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md text-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-red-50 hover:text-red-600"
            >
              <FaTrash className="text-sm" />
            </button>
          </div>
        ))}
      </div>
      )}
    </div>
  );
};

export default AllReviews;