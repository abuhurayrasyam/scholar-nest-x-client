import React, { useState } from "react";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";

const FeedbackModal = ({ isOpen, onClose, application, onFeedbackSubmit }) => {
  const axiosSecure = useAxiosSecure();
  const [feedback, setFeedback] = useState(application?.feedback || "");
  const [loading, setLoading] = useState(false);

  if (!isOpen || !application) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (feedback.trim() === "") {
      Swal.fire("Error", "Feedback cannot be empty.", "error");
      return;
    }

    setLoading(true);
    try {
      const res = await axiosSecure.put(
        `/application/${application._id}/feedback`,
        { feedback }
      );

      if (res.status !== 200 && res.status !== 201) {
        throw new Error("Failed to submit feedback");
      }

      Swal.fire("Success", "Feedback submitted successfully!", "success");
      onFeedbackSubmit();
      onClose();

    } catch (err) {
      Swal.fire("Error", err.message || "Something went wrong.", "error");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white max-w-md w-full rounded-lg p-6 shadow-lg"
      >
        <h2 className="text-xl font-semibold mb-4 text-primary text-center">
          Provide Feedback
        </h2>
        <textarea
          className="textarea textarea-bordered w-full mb-4"
          rows={5}
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Write your feedback here..."
          required
        />

        <div className="flex justify-between">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-outline btn-sm"
            disabled={loading}
          >
            Cancel
          </button>
          <button type="submit" className="btn btn-primary btn-sm" disabled={loading}>
            {loading ? "Submitting..." : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default FeedbackModal;