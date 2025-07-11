import { FaMapMarkerAlt, FaCalendarAlt, FaMoneyBillWave, FaBookOpen, FaUniversity } from "react-icons/fa";
import { Link } from "react-router";

const ScholarshipDetailsCardCompact = ({ scholarship }) => {
  return (
    <div className="bg-base-200 rounded-3xl shadow-xl p-10 max-w-7xl mx-auto grid gap-6 md:grid-cols-3 items-start">
      
      <div className="flex flex-col items-center md:items-start space-y-4">
        <img
          src={scholarship?.logo}
          alt={scholarship?.universityName}
          className="w-32 h-32 object-cover rounded-xl shadow-md hover:scale-105 transition-transform duration-300"
        />
        <div className="text-center md:text-left">
          <h1 className="text-3xl font-extrabold text-neutral mb-1 leading-tight">
            {scholarship?.scholarshipName}
          </h1>
          <p className="text-lg text-primary font-semibold flex items-center gap-2">
            <FaUniversity className="text-accent" />
            {scholarship?.universityName}
          </p>
          <p className="text-gray-600 mt-2 flex items-center gap-1 text-xs sm:text-sm">
            <FaMapMarkerAlt className="text-accent" />
            {scholarship?.city}, {scholarship?.country}
          </p>
        </div>
      </div>

      <div className="space-y-5 text-gray-700">
        <DetailRowCompact icon={<FaBookOpen className="text-accent" />} label="Subject" value={scholarship?.subjectCategory} />
        <DetailRowCompact icon={<FaMoneyBillWave className="text-accent" />} label="Scholarship Type" value={scholarship?.scholarshipCategory} />
        <DetailRowCompact icon={<FaBookOpen className="text-accent" />} label="Degree" value={scholarship?.degree} />
        <DetailRowCompact icon={<FaCalendarAlt className="text-accent" />} label="Application Deadline" value={scholarship?.deadline} />
      </div>

      <div className="space-y-5 text-gray-700">
        <DetailRowCompact icon={<FaMoneyBillWave className="text-accent" />} label="Application Fee" value={`$${scholarship?.applicationFees}`} />
        <DetailRowCompact icon={<FaMoneyBillWave className="text-accent" />} label="Service Charge" value={`$${scholarship?.serviceCharge}`} />
        <DetailRowCompact icon={<FaMoneyBillWave className="text-accent" />} label="Tuition Fee" value={`$${scholarship?.tuitionFees || "N/A"}`} />
        <DetailRowCompact icon={<FaCalendarAlt className="text-accent" />} label="Post Date" value={new Date(scholarship?.postDate).toLocaleDateString()} />

        <Link to={`/apply-scholarship/${scholarship?._id}`}>
          <button
            type="button"
            className="mt-4 w-full py-3 rounded-sm bg-primary text-white text-base font-semibold hover:bg-secondary transition"
          >
            Apply Scholarship
          </button>
        </Link>
      </div>
    </div>
  );
};

const DetailRowCompact = ({ icon, label, value }) => (
  <div className="flex items-center gap-3">
    <div className="text-xl">{icon}</div>
    <div>
      <p className="text-xs font-semibold text-primary">{label}</p>
      <p className="text-sm font-medium text-neutral">{value}</p>
    </div>
  </div>
);

export default ScholarshipDetailsCardCompact;
