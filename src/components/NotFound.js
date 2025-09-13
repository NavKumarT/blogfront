import { useNavigate } from "react-router-dom";

export const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center text-center p-10 bg-white rounded-xl shadow-lg">
      <h1 className="text-8xl font-extrabold text-gray-900 mb-4">404</h1>
      <p className="text-3xl font-semibold text-gray-700 mb-6">
        Page Not Found
      </p>
      <p className="text-lg text-gray-500 mb-8">
        The page you are looking for does not exist or has been moved.
      </p>
      <button
        onClick={() => navigate("/")}
        className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors duration-200"
      >
        Go to Home
      </button>
    </div>
  );
};

export default NotFound;
