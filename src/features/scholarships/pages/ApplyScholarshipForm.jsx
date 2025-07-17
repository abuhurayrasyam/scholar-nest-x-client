import React, { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useParams, useNavigate } from "react-router";
import Swal from "sweetalert2";
import { useQuery } from "@tanstack/react-query";
import { AuthContext } from "../../../contexts/AuthContext/AuthContext";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Loading from "../../../components/Loading";
import axios from "axios";
import useDocumentTitle from "../../../hooks/useDocumentTitle";

const ApplyScholarshipForm = () => {
  useDocumentTitle("ScholarNestX | Scholarship Application Form");
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();
  const [dbUser, setDbUser] = useState(null);

  useEffect(() => {
    const fetchDbUser = async () => {
        const res = await axiosSecure.get(`/users/${user.email}`);
        setDbUser(res.data);
    };
    if (user?.email) {
      fetchDbUser();
    }

    window.scrollTo(0, 0);
  }, [user, axiosSecure]);

  const { data: scholarship, isLoading: loadingScholarship } = useQuery({
    queryKey: ["scholarship", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/scholarship/${id}`);
      return res.data.scholarship;
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [preview, setPreview] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [cloudinaryId, setCloudinaryId] = useState("");
  const [imageUploading, setImageUploading] = useState(false);
  const maxFileSize = 500 * 1024;

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  const handleImageUpload = async (file) => {
    setImageUploading(true);
    try {
      if (cloudinaryId) {
        await axios.post(`${import.meta.env.VITE_API_BASE_URL}/delete-image`, { public_id: cloudinaryId });
      }
      const base64 = await toBase64(file);
      const res = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/upload-image`, {
        image: base64,
        type: "applicant-photos",
      });
      setImageUrl(res.data.imageUrl);
      setCloudinaryId(res.data.public_id);
    } catch (error) {
      Swal.fire("Error", "Image upload failed. Please try again.", error);
    } finally {
      setImageUploading(false);
    }
  };

  const onSubmit = async (formData) => {
    const application = {
      ...formData,
      photo: imageUrl,
      applicantName: user.displayName,
      applicantEmail: user.email,
      user_id: dbUser?._id,
      scholarship_id: scholarship._id,
      scholarshipName: scholarship.scholarshipName,
      universityName: scholarship.universityName,
      scholarshipCategory: scholarship.scholarshipCategory,
      subjectCategory: scholarship.subjectCategory,
      deadline: scholarship.deadline,
      appliedAt: new Date().toISOString(),
      applicationStatus: "pending",
      payment_status: "unpaid",
      applicationFees: Number(scholarship.applicationFees),
      serviceCharge: Number(scholarship.serviceCharge),
    };

    try {
      const res = await axiosSecure.post("/applications", application);
      if (res.data.insertedId) {
        reset();
        setPreview(null);
        setImageUrl("");
        setCloudinaryId("");
        navigate(`/payment/${res.data.insertedId}`);
    }
    } catch (err) {
      Swal.fire("Error", "Failed to apply. Please try again.", err);
    }
  };

  if (loadingScholarship) return <Loading></Loading>;

  return (
    <div className="w-11/12 mx-auto">
      <div className="max-w-3xl mx-auto my-10 bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center mb-6 text-primary">
          Apply for Scholarship
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="col-span-full">
            <label className="block mb-1 text-sm font-semibold text-gray-700">Applicant Photo</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file && file.size <= maxFileSize) {
                  setPreview(URL.createObjectURL(file));
                  handleImageUpload(file);
                } else {
                  Swal.fire("Error", "Image must be less than 500KB", "error");
                }
              }}
              className="file-input file-input-bordered w-full"
              disabled={imageUploading}
            />
            {preview && (
              <img
                src={preview}
                alt="Applicant preview"
                className="mt-3 h-24 rounded-md object-cover"
              />
            )}
            {imageUploading && <p className="text-sm text-gray-500 mt-1">Uploading image...</p>}
          </div>

          <div className="flex flex-col">
              <label className="block mb-1 text-sm font-semibold text-gray-700">Phone Number</label>
              <input
              {...register("phone", { required: "Phone number is required" })}
              placeholder="Enter Your Phone Number"
              className="input input-bordered w-full"
              type="number"
              />
              {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>}
          </div>

          <div>
              <label className="block mb-1 text-sm font-semibold text-gray-700">Select Gender</label>
              <select
                  {...register("gender", { required: "Gender selection is required" })}
                  className="select select-bordered w-full"
                  >
                  <option value="">Select Your Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
              </select>
              {errors.gender && <p className="text-red-600 text-sm mt-1">{errors.gender.message}</p>}
          </div>

          <div>
              <label className="block mb-1 text-sm font-semibold text-gray-700">Country</label>
              <input
              {...register("country", { required: "Country is required" })}
              placeholder="Enter Your Country"
              className="input input-bordered w-full"
              />
              {errors.country && <p className="text-red-600 text-sm mt-1">{errors.country.message}</p>}
          </div>

          <div>
              <label className="block mb-1 text-sm font-semibold text-gray-700">District</label>
              <input
              {...register("district", { required: "District is required" })}
              placeholder="Enter Your District"
              className="input input-bordered w-full"
              />
              {errors.district && <p className="text-red-600 text-sm mt-1">{errors.district.message}</p>}
          </div>
          
          <div>
              <label className="block mb-1 text-sm font-semibold text-gray-700">Village</label>
              <input
              {...register("village", { required: "Village is required" })}
              placeholder="Enter Your Village"
              className="input input-bordered w-full"
              />
              {errors.village && <p className="text-red-600 text-sm mt-1">{errors.village.message}</p>}
          </div>

          <div>
              <label className="block mb-1 text-sm font-semibold text-gray-700">SSC Result</label>
              <input
              {...register("sscResult", { required: "SSC Result is required" })}
              placeholder="Enter Your SSC Result"
              className="input input-bordered w-full"
              />
              {errors.sscResult && <p className="text-red-600 text-sm mt-1">{errors.sscResult.message}</p>}
          </div>
          
          <div>
              <label className="block mb-1 text-sm font-semibold text-gray-700">HSC Result</label>
              <input
              {...register("hscResult", { required: "HSC Result is required" })}
              placeholder="Enter Your HSC Result"
              className="input input-bordered w-full"
              />
              {errors.hscResult && <p className="text-red-600 text-sm mt-1">{errors.hscResult.message}</p>}
          </div>

          <div>
              <label className="block mb-1 text-sm font-semibold text-gray-700">Select Study Gap</label>
              <select {...register("studyGap")} className="select select-bordered w-full">
                  <option value="">Select Study Gap (Optional)</option>
                  <option>1 Year</option>
                  <option>2 Years</option>
                  <option>3+ Years</option>
              </select>
          </div>
          
          <div>
              <label className="block mb-1 text-sm font-semibold text-gray-700">Applying Degree</label>
              <select
              {...register("degree", { required: "Degree selection is required" })}
              className="select select-bordered w-full"
              >
              <option value="">Select Applying Degree</option>
              <option>Diploma</option>
              <option>Bachelor</option>
              <option>Masters</option>
              </select>
              {errors.degree && <p className="text-red-600 text-sm mt-1">{errors.degree.message}</p>}
          </div>

          <div>
              <label className="block mb-1 text-sm font-semibold text-gray-700">University Name</label>
              <input
              value={scholarship?.universityName || ""}
              readOnly
              className="input input-bordered w-full bg-gray-100"
              placeholder="University Name"
              />
          </div>

          <div>
              <label className="block mb-1 text-sm font-semibold text-gray-700">Subject Category</label>
              <input
              value={scholarship?.subjectCategory || ""}
              readOnly
              className="input input-bordered w-full bg-gray-100"
              placeholder="Subject Category"
              />
          </div>

          <div>
              <label className="block mb-1 text-sm font-semibold text-gray-700">Scholarship Category</label>
              <input
              value={scholarship?.scholarshipCategory || ""}
              readOnly
              className="input input-bordered w-full bg-gray-100"
              placeholder="Scholarship Category"
              />
          </div>
          
          <button
            type="submit"
            className={`btn btn-primary col-span-full mt-4 ${imageUploading ? "opacity-50 cursor-not-allowed" : ""
              }`}
            disabled={imageUploading}
          >
            {imageUploading ? "Uploading Image..." : "Submit & Continue to Payment"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ApplyScholarshipForm;