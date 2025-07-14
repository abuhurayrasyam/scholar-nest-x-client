import React, { useState } from "react";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";

const EditReviewModal = ({ review, onClose, setReviews }) => {
  const axiosSecure = useAxiosSecure();
  const [rating, setRating] = useState(review.rating);
  const [comment, setComment] = useState(review.comment);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updatedReview = {
      rating,
      comment,
      reviewDate: new Date().toISOString(),
    };

    const res = await axiosSecure.patch(`/reviews/${review._id}`, updatedReview);

    if (res.data.modifiedCount > 0) {
      Swal.fire("Updated!", "Your review has been updated.", "success");
      setReviews((prev) =>
        prev.map((r) => (r._id === review._id ? { ...r, ...updatedReview } : r))
      );
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full relative">
        <h3 className="text-xl font-bold mb-4 text-center text-primary">Edit Review</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-semibold mb-1">Rating (1–5)</label>
            <input
              type="number"
              className="input input-bordered w-full"
              min={1}
              max={5}
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              required
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Comment</label>
            <textarea
              className="textarea textarea-bordered w-full"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              required
            />
          </div>
          <div className="flex justify-end gap-3">
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditReviewModal;