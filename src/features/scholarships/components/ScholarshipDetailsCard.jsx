import { FaMapMarkerAlt, FaCalendarAlt, FaMoneyBillWave, FaBookOpen, FaUniversity, FaInfoCircle } from "react-icons/fa";
import { Link } from "react-router";

const ScholarshipDetailsCardCompact = ({ scholarship }) => {
  return (
    <div className="bg-base-200 rounded-3xl shadow-xl p-6 md:p-8 max-w-7xl mx-auto">

      <div className="flex flex-col gap-6 lg:flex-row lg:gap-8 mb-6">

        <div className="lg:w-[30%] flex flex-col items-center lg:items-start space-y-4 lg:pr-4">
          <div className="relative group">
            <img
              src={scholarship?.logo}
              alt={scholarship?.universityName}
              className="w-32 h-32 object-contain rounded-xl shadow-lg border-2 border-primary/20 group-hover:border-primary transition-all duration-300"
            />
            <div className="absolute inset-0 bg-primary/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
          
          <div className="text-center lg:text-left space-y-2 w-full">
            <h1 className="text-2xl md:text-3xl font-bold text-neutral mb-1 leading-tight">
              {scholarship?.scholarshipName}
            </h1>
            <p className="text-lg text-primary font-semibold flex items-center justify-center lg:justify-start gap-2">
              <FaUniversity className="text-accent text-xl" />
              {scholarship?.universityName}
            </p>
            <p className="text-gray-600 mt-2 flex items-center justify-center lg:justify-start gap-1 text-sm">
              <FaMapMarkerAlt className="text-accent" />
              {scholarship?.city}, {scholarship?.country}
            </p>
          </div>
        </div>

        <div className="lg:w-[40%] flex justify-center border-l border-r border-gray-200 lg:border-gray-300 lg:px-6">
          <div className="space-y-5 w-full max-w-xs">
            <DetailRowCompact 
              icon={<FaBookOpen className="text-accent text-lg" />} 
              label="Subject" 
              value={scholarship?.subjectCategory} 
            />
            <DetailRowCompact 
              icon={<FaMoneyBillWave className="text-accent text-lg" />} 
              label="Scholarship Type" 
              value={scholarship?.scholarshipCategory} 
            />
            <DetailRowCompact 
              icon={<FaBookOpen className="text-accent text-lg" />} 
              label="Degree" 
              value={scholarship?.degree} 
            />
            <DetailRowCompact 
              icon={<FaCalendarAlt className="text-accent text-lg" />} 
              label="Deadline" 
              value={scholarship?.deadline} 
            />
          </div>
        </div>

        <div className="lg:w-[30%] flex flex-col items-end">
          <div className="space-y-5 w-full max-w-xs">
            <DetailRowCompact 
              icon={<FaMoneyBillWave className="text-accent text-lg" />} 
              label="Application Fee" 
              value={`$${scholarship?.applicationFees}`} 
            />
            <DetailRowCompact 
              icon={<FaMoneyBillWave className="text-accent text-lg" />} 
              label="Service Charge" 
              value={`$${scholarship?.serviceCharge}`} 
            />
            <DetailRowCompact 
              icon={<FaMoneyBillWave className="text-accent text-lg" />} 
              label="Tuition Fee" 
              value={`$${scholarship?.tuitionFees || "N/A"}`} 
            />
            <DetailRowCompact 
              icon={<FaCalendarAlt className="text-accent text-lg" />} 
              label="Posted" 
              value={new Date(scholarship?.postDate).toLocaleDateString()} 
            />

            <Link to={`/apply-scholarship/${scholarship?._id}`} className="block mt-2 w-full">
              <button
                type="button"
                className="w-full py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-bold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                Apply Now
              </button>
            </Link>
          </div>
        </div>
      </div>

      <div className={`bg-gradient-to-r ${scholarship?.description ? 'from-primary/10 to-secondary/10' : 'from-accent/10 to-accent/20'} rounded-xl p-6 shadow-inner border ${scholarship?.description ? 'border-primary/20' : 'border-accent/30'}`}>
        <div className="flex items-center gap-3 mb-3">
          <FaInfoCircle className={`text-2xl ${scholarship?.description ? 'text-primary' : 'text-accent'}`} />
          <h3 className={`text-lg font-bold text-neutral`}>
            {scholarship?.description ? 'Description' : 'About This Scholarship'}
          </h3>
        </div>
        <p className={`text-sm md:text-base text-gray-500`}>
          {scholarship?.description || "We're gathering more details about this exciting opportunity. Check back soon or contact the university for more information!"}
        </p>
      </div>
    </div>
  );
};

const DetailRowCompact = ({ icon, label, value }) => (
  <div className="flex items-start gap-3">
    <div className="mt-1">{icon}</div>
    <div>
      <p className="text-xs font-bold uppercase tracking-wide text-primary/80">{label}</p>
      <p className="text-sm md:text-base font-medium text-neutral leading-tight">{value}</p>
    </div>
  </div>
);

export default ScholarshipDetailsCardCompact;