import React, { useContext, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import Swal from 'sweetalert2';
import axios from 'axios';
import { AuthContext } from '../../../../contexts/AuthContext/AuthContext';
import useAxiosSecure from '../../../../hooks/useAxiosSecure';
import useDocumentTitle from '../../../../hooks/useDocumentTitle';

const AddScholarship = () => {
  useDocumentTitle("ScholarNestX | Add Scholarship");
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const axiosSecure = useAxiosSecure();
  const { user } = useContext(AuthContext);
  const [preview, setPreview] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const [cloudinaryId, setCloudinaryId] = useState('');
  const [imageUploading, setImageUploading] = useState(false);
  const maxFileSize = 500 * 1024;

  const toBase64 = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
  });

  const handleImageUpload = async (file) => {
    setImageUploading(true);
    if (cloudinaryId) {
      await axios.post(`${import.meta.env.VITE_API_BASE_URL}/delete-image`, {
        public_id: cloudinaryId,
      });
    }
    try {
      const base64 = await toBase64(file);
      const res = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/upload-image`, {
        image: base64,
        type: 'university-logos',
      });
      setImageUrl(res.data.imageUrl);
      setCloudinaryId(res.data.public_id);
    } catch (error) {
      Swal.fire("Error", "Failed to upload image", error);
    } finally {
      setImageUploading(false);
    }
  };

  const onSubmit = async (data) => {
    const scholarship = {
      ...data,
      applicationFees: Number(data.applicationFees),
      serviceCharge: Number(data.serviceCharge),
      logo: imageUrl,
      postDate: new Date().toISOString(),
    };
    try {
      const res = await axiosSecure.post(`/scholarships`, scholarship);
      if (res.data.insertedId) {
        Swal.fire("Added", "Scholarship added successfully", "success");
        reset();
        setImageUrl('');
        setPreview(null);
        setCloudinaryId('');
      }
    } catch (error) {
      Swal.fire("Error", "Failed to add scholarship", error);
    }
  };

  useEffect(() => {
        window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-base-100 py-10 px-5 md:px-20">
      <div className="max-w-4xl mx-auto bg-base-200 shadow-lg border border-base-300 rounded-xl p-8">
        <h2 className="text-2xl font-bold text-primary mb-6 text-center">Add New Scholarship</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className='mb-3'>
            <label htmlFor="postedUserEmail" className="block text-gray-400 mb-1">Posted User Email</label>
            <input
              type="email"
              id="postedUserEmail"
              value={user?.email || ""}
              readOnly
              className="input input-bordered bg-base-300 text-neutral cursor-not-allowed w-full"
              {...register("postedUserEmail", { required: true })}
            />
            {errors.postedUserEmail && (
              <p className="text-error text-sm mt-1">Posted Email is required</p>
            )}
          </div>

          <div className="md:col-span-2 mb-3">
              <label className="label">University Logo</label>
              <input
                type="file"
                accept="image/*"
                className="file-input bg-base-300 w-full"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file && file.size < maxFileSize) {
                    setPreview(URL.createObjectURL(file));
                    handleImageUpload(file);
                  } else {
                    Swal.fire("Error", "Image must be less than 500KB", "error");
                  }
                }}
              />
              {preview && <img src={preview} alt="preview" className="mt-2 h-24 rounded-md" />}
            </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="label">Scholarship Name</label>
              <input {...register("scholarshipName", { required: true })} className="input bg-base-300 input-bordered w-full" placeholder="Ex: MIT Full Ride" />
              {errors.scholarshipName && <p className="text-error text-sm">Scholarship Name is required</p>}
            </div>

            <div>
              <label className="label">University Name</label>
              <input {...register("universityName", { required: true })} className="input bg-base-300 input-bordered w-full" placeholder="Ex: MIT" />
              {errors.universityName && <p className="text-error text-sm">University Name is required</p>}
            </div>

            <div>
              <label className="label">University Country</label>
              <input {...register("country", { required: true })} className="input bg-base-300 input-bordered w-full" placeholder="Ex: USA" />
              {errors.country && <p className="text-error text-sm">Country is required</p>}
            </div>

            <div>
              <label className="label">University City</label>
              <input {...register("city", { required: true })} className="input bg-base-300 input-bordered w-full" placeholder="Ex: Cambridge" />
              {errors.city && <p className="text-error text-sm">City is required</p>}
            </div>

            <div>
              <label className="label">World Rank</label>
              <input type="number" {...register("rank", { required: true })} className="input bg-base-300 input-bordered w-full" placeholder="Ex: 1" />
              {errors.rank && <p className="text-error text-sm">World Rank is required</p>}
            </div>

            <div>
              <label className="label">Subject Category</label>
              <select {...register("subjectCategory", { required: true })} className="select bg-base-300 select-bordered w-full">
                <option value="">Select a Subject</option>
                <option value="Agriculture">Agriculture</option>
                <option value="Engineering">Engineering</option>
                <option value="Doctor">Doctor</option>
              </select>
              {errors.subjectCategory && <p className="text-error text-sm">Subject Category is required</p>}
            </div>

            <div>
              <label className="label">Scholarship Category</label>
              <select {...register("scholarshipCategory", { required: true })} className="select bg-base-300 select-bordered w-full">
                <option value="">Select a Scholarship</option>
                <option value="Full fund">Full fund</option>
                <option value="Partial">Partial</option>
                <option value="Self-fund">Self-fund</option>
              </select>
              {errors.scholarshipCategory && <p className="text-error text-sm">Scholarship Category is required</p>}
            </div>

            <div>
              <label className="label">Degree</label>
              <select {...register("degree", { required: true })} className="select bg-base-300 select-bordered w-full">
                <option value="">Select One</option>
                <option value="Diploma">Diploma</option>
                <option value="Bachelor">Bachelor</option>
                <option value="Masters">Masters</option>
              </select>
              {errors.degree && <p className="text-error text-sm">Degree is required</p>}
            </div>

            <div>
              <label className="label">Application Fees</label>
              <input type="text" {...register("applicationFees", { required: true })} className="input bg-base-300 input-bordered w-full" placeholder="Ex: $100" />
              {errors.applicationFees && <p className="text-error text-sm">Application Fees is required</p>}
            </div>

            <div>
              <label className="label">Service Charge</label>
              <input type="text" {...register("serviceCharge", { required: true })} className="input bg-base-300 input-bordered w-full" placeholder="Ex: $20" />
              {errors.serviceCharge && <p className="text-error text-sm">Service Charge is required</p>}
            </div>

            <div>
              <label className="label">Application Deadline</label>
              <input type="date" {...register("deadline", { required: true })} className="input bg-base-300 input-bordered w-full" />
              {errors.deadline && <p className="text-error text-sm">Application Deadline is required</p>}
            </div>

            <div>
              <label className="label">Tuition Fees (Optional)</label>
              <input type="text" {...register("tuitionFees")} className="input bg-base-300 input-bordered w-full" placeholder="Ex: $1000 / Semester" />
            </div>

            <div className='md:col-span-2'>
              <label className="label">Descriptions (Optional)</label>
              <input type="text" {...register("description")} className="input bg-base-300 input-bordered w-full" placeholder="Descriptions" />
            </div>
            
            <div className="md:col-span-2 flex justify-center">
              <button
                type="submit"
                className={`btn btn-primary text-white ${imageUploading ? 'opacity-50 cursor-not-allowed' : ''}`}
                disabled={imageUploading}
              >
                {imageUploading ? 'Uploading Image...' : 'Add Scholarship'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddScholarship;
