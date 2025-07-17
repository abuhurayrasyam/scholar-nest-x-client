import React, { useEffect, useState, useContext } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import axios from "axios";
import { AuthContext } from "../../../../contexts/AuthContext/AuthContext";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";

const EditScholarshipModal = ({ isOpen, onClose, scholarship, refetch }) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  const axiosSecure = useAxiosSecure();
  const { user } = useContext(AuthContext);
  const [preview, setPreview] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [cloudinaryId, setCloudinaryId] = useState("");
  const [uploading, setUploading] = useState(false);
  const maxSize = 500 * 1024;

  useEffect(() => {
    if (scholarship) {
      const { _id, ...fields } = scholarship;
      Object.entries(fields).forEach(([key, value]) => {
        setValue(key, value);
      });
      setImageUrl(scholarship.logo);
      setCloudinaryId(scholarship.cloudinaryId || "");
      setPreview(scholarship.logo);
    }
  }, [scholarship, setValue]);

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
    });

  const handleImageUpload = async (file) => {
    setUploading(true);
    if (cloudinaryId) {
      await axios.post(`${import.meta.env.VITE_API_BASE_URL}/delete-image`, {
        public_id: cloudinaryId,
      });
    }
    try {
      const base64 = await toBase64(file);
      const res = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/upload-image`, {
        image: base64,
        type: "university-logos",
      });
      setImageUrl(res.data.imageUrl);
      setCloudinaryId(res.data.public_id);
      setPreview(URL.createObjectURL(file));
    } catch {
      Swal.fire("Error", "Image upload failed", "error");
    } finally {
      setUploading(false);
    }
  };

  const onSubmit = async (data) => {
    const updated = {
      ...data,
      logo: imageUrl,
      cloudinaryId,
      updatedAt: new Date().toISOString(),
      updatedBy: user?.email || "unknown",
    };

    try {
      const res = await axiosSecure.put(`/scholarship/${scholarship._id}`, updated);
      if (res.data.modifiedCount > 0) {
        Swal.fire("Updated", "Scholarship updated successfully", "success");
        refetch();
        onClose();
      } else {
        Swal.fire("No Change", "No changes were made", "info");
      }
    } catch {
      Swal.fire("Error", "Update failed", "error");
    }
  };

  if (!isOpen || !scholarship) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-2xl rounded-lg p-6 shadow-lg overflow-y-auto max-h-screen">
        <h3 className="text-xl font-bold mb-4 text-center text-primary">Edit Scholarship</h3>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="label">University Logo</label>
            <input
              type="file"
              accept="image/*"
              className="file-input w-full"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file && file.size < maxSize) {
                  handleImageUpload(file);
                } else {
                  Swal.fire("Error", "Image must be less than 500KB", "error");
                }
              }}
            />
            {preview && <img src={preview} alt="preview" className="mt-2 h-20" />}
          </div>

          <div>
            <label className="label">Scholarship Name</label>
            <input {...register("scholarshipName", { required: true })} className="input input-bordered w-full" />
            {errors.scholarshipName && <p className="text-error text-sm">Required</p>}
          </div>

          <div>
            <label className="label">University Name</label>
            <input {...register("universityName", { required: true })} className="input input-bordered w-full" />
            {errors.universityName && <p className="text-error text-sm">Required</p>}
          </div>

          <div>
            <label className="label">University Country</label>
            <input {...register("country", { required: true })} className="input input-bordered w-full" />
            {errors.country && <p className="text-error text-sm">Required</p>}
          </div>

          <div>
            <label className="label">University City</label>
            <input {...register("city", { required: true })} className="input input-bordered w-full" />
            {errors.city && <p className="text-error text-sm">Required</p>}
          </div>

          <div>
            <label className="label">World Rank</label>
            <input type="number" {...register("rank", { required: true })} className="input input-bordered w-full" />
            {errors.rank && <p className="text-error text-sm">Required</p>}
          </div>

          <div>
            <label className="label">Subject Category</label>
            <select {...register("subjectCategory", { required: true })} className="select select-bordered w-full">
              <option value="Agriculture">Agriculture</option>
              <option value="Engineering">Engineering</option>
              <option value="Doctor">Doctor</option>
            </select>
            {errors.subjectCategory && <p className="text-error text-sm">Required</p>}
          </div>

          <div>
            <label className="label">Scholarship Category</label>
            <select {...register("scholarshipCategory", { required: true })} className="select select-bordered w-full">
              <option value="Full fund">Full fund</option>
              <option value="Partial">Partial</option>
              <option value="Self-fund">Self-fund</option>
            </select>
            {errors.scholarshipCategory && <p className="text-error text-sm">Required</p>}
          </div>

          <div>
            <label className="label">Degree</label>
            <select {...register("degree", { required: true })} className="select select-bordered w-full">
              <option value="Diploma">Diploma</option>
              <option value="Bachelor">Bachelor</option>
              <option value="Masters">Masters</option>
            </select>
            {errors.degree && <p className="text-error text-sm">Required</p>}
          </div>

          <div>
            <label className="label">Application Fees</label>
            <input {...register("applicationFees", { required: true })} className="input input-bordered w-full" />
            {errors.applicationFees && <p className="text-error text-sm">Required</p>}
          </div>

          <div>
            <label className="label">Service Charge</label>
            <input {...register("serviceCharge")} className="input input-bordered w-full" />
          </div>

          <div>
            <label className="label">Tuition Fees (Optional)</label>
            <input {...register("tuitionFees")} className="input input-bordered w-full" />
          </div>

          <div>
              <label className="label">Descriptions (Optional)</label>
              <input type="text" {...register("description")} className="input bg-base-300 input-bordered w-full" placeholder="Descriptions" />
          </div>

          <div>
            <label className="label">Created By</label>
            <input value={scholarship?.postedUserEmail || ""} readOnly className="input input-bordered w-full bg-gray-100" />
          </div>

          <div>
            <label className="label">Created At</label>
            <input value={new Date(scholarship?.postDate).toLocaleString()} readOnly className="input input-bordered w-full bg-gray-100" />
          </div>

          <div className="flex justify-end gap-4 pt-4">
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={uploading}>
              {uploading ? "Uploading..." : "Update"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditScholarshipModal;