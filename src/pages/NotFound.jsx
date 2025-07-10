import { useNavigate } from "react-router";
import { FaExclamationTriangle } from "react-icons/fa";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-warning to-white px-6">
      <div className="text-center max-w-md p-8 rounded-2xl shadow-lg bg-base-100 border border-warning">
        <div className="text-warning mb-4">
          <FaExclamationTriangle className="text-6xl mx-auto" />
        </div>
        <h1 className="text-4xl font-bold text-warning mb-2">404 Not Found</h1>
        <p className="text-gray-600 mb-6">
          Sorry! The page you are looking for doesn't exist or has been moved.
        </p>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-2 bg-primary hover:bg-secondary text-white font-semibold rounded-lg transition-all duration-300"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default NotFound;