import React, { useState } from "react";
import { Dialog } from "@headlessui/react";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";

const ReviewModal = ({ isOpen, onClose, scholarship, user }) => {
  const axiosSecure = useAxiosSecure();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const handleReviewSubmit = async (e) => {
    e.preventDefault();

    const review = {
      rating,
      comment,
      reviewDate: new Date().toISOString(),
      scholarshipName: scholarship.scholarshipName || "Unknown",
      universityName: scholarship.universityName,
      universityId: scholarship.scholarship_id,
      subjectCategory: scholarship.subjectCategory,
      userName: user.displayName,
      userEmail: user.email,
      userImage: user.photoURL || null,
    };

    try {
      const res = await axiosSecure.post("/reviews", review);
      if (res.data.insertedId) {
        Swal.fire("Thank You!", "Your review has been submitted.", "success");
        onClose();
      }
    } catch (error) {
      Swal.fire("Error", "Failed to submit review. Try again.", error);
    }
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="fixed z-50 inset-0 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4">
        <Dialog.Panel className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6 space-y-4">
          <Dialog.Title className="text-2xl font-bold text-center text-primary">Leave a Review</Dialog.Title>
          
          <form onSubmit={handleReviewSubmit} className="space-y-4">
            <div>
              <label className="font-semibold">Rating (1–5)</label>
              <input
                type="number"
                min={1}
                max={5}
                value={rating}
                onChange={(e) => setRating(parseInt(e.target.value))}
                className="input input-bordered w-full"
                required
              />
            </div>

            <div>
              <label className="font-semibold">Your Comment</label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={4}
                className="textarea textarea-bordered w-full"
                placeholder="Write your review here..."
                required
              ></textarea>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="btn btn-ghost border-gray-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary text-white"
              >
                Submit Review
              </button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
};

export default ReviewModal;