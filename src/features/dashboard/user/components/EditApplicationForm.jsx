import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";
import Loading from "../../../../components/Loading";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const EditApplicationForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();

  const [imageUrl, setImageUrl] = useState("");
  const [cloudinaryId, setCloudinaryId] = useState("");
  const [preview, setPreview] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [imageUploading, setImageUploading] = useState(false);
  const maxFileSize = 500 * 1024;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const { isLoading } = useQuery({
    queryKey: ["application", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/application/${id}/own`);
      const app = res.data;
      setImageUrl(app.photo);
      setCloudinaryId(app.photoPublicId || "");
      reset(app);
      return app;
    },
  });

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
    });

  const onSubmit = async (formData) => {

    Swal.fire({
        title: 'Updating Your Application',
        allowOutsideClick: false,
        allowEscapeKey: false,
        didOpen: () => {
            Swal.showLoading();
        }
    });

    const { _id, ...restData } = formData;
    let newImageUrl = imageUrl;
    let newCloudinaryId = cloudinaryId;

    setImageUploading(true);
    try {
      if (selectedFile) {
        if (cloudinaryId) {
          await axios.post(`${import.meta.env.VITE_API_BASE_URL}/delete-image`, { public_id: cloudinaryId });
        }

        const base64 = await toBase64(selectedFile);
        const uploadRes = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/upload-image`, {
          image: base64,
          type: "applicant-photos",
        });

        newImageUrl = uploadRes.data.imageUrl;
        newCloudinaryId = uploadRes.data.public_id;
      }

      const updatedApp = {
        ...restData,
        photo: newImageUrl,
        photoPublicId: newCloudinaryId,
        updatedAt: new Date().toISOString(),
      };

      const res = await axiosSecure.patch(`/update-application/${id}/own`, updatedApp);
      if (res.data.modifiedCount > 0) {
        Swal.close();
        Swal.fire("Updated", "Application updated successfully!", "success");
        navigate("/dashboard/my-applications");
      } else {
        Swal.fire("No Changes", "Nothing was updated.", "info");
      }
    } catch (error) {
      Swal.close();
      Swal.fire("Error", "Update failed. Please try again.", error);
    } finally {
      setImageUploading(false);
    }
  };

  if (isLoading) return <Loading />;

  return (
    <div className="max-w-3xl mx-auto my-10 bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-2xl font-bold text-center mb-6 text-primary">
        Edit Application
      </h2>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div className="col-span-full">
          <label className="block mb-1 text-sm font-semibold">
            Applicant Photo
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files[0];
              if (file && file.size <= maxFileSize) {
                setSelectedFile(file);
                setPreview(URL.createObjectURL(file));
              } else {
                Swal.fire("Error", "Image must be less than 500KB", "error");
              }
            }}
            className="file-input file-input-bordered w-full"
            disabled={imageUploading}
          />
          {(preview || imageUrl) && (
            <img
              src={preview || imageUrl}
              alt="Preview"
              className="mt-3 h-24 rounded-md object-cover"
            />
          )}
        </div>

        <div>
          <label>Phone Number</label>
          <input
            {...register("phone", { required: "Phone is required" })}
            className="input input-bordered w-full"
            type="text"
          />
          {errors.phone && (
            <p className="text-red-600 text-sm">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label>Gender</label>
          <select
            {...register("gender", { required: true })}
            className="select select-bordered w-full"
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
          {errors.gender && (
            <p className="text-red-600 text-sm">Gender is required</p>
          )}
        </div>

        <div>
          <label>Country</label>
          <input
            {...register("country", { required: true })}
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label>District</label>
          <input
            {...register("district", { required: true })}
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label>Village</label>
          <input
            {...register("village", { required: true })}
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label>SSC Result</label>
          <input
            {...register("sscResult", { required: true })}
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label>HSC Result</label>
          <input
            {...register("hscResult", { required: true })}
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label>Study Gap</label>
          <select {...register("studyGap")} className="select select-bordered w-full">
            <option value="">Select Study Gap</option>
            <option>1 Year</option>
            <option>2 Years</option>
            <option>3+ Years</option>
          </select>
        </div>

        <div className="col-span-full">
          <label>Degree</label>
          <select
            {...register("degree", { required: true })}
            className="select select-bordered w-full"
          >
            <option value="">Select Degree</option>
            <option>Diploma</option>
            <option>Bachelor</option>
            <option>Masters</option>
          </select>
        </div>

        <button
          type="submit"
          className={`btn btn-primary col-span-full mt-4 ${
            imageUploading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={imageUploading}
        >
          {imageUploading ? "Uploading..." : "Update Application"}
        </button>
      </form>
    </div>
  );
};

export default EditApplicationForm;