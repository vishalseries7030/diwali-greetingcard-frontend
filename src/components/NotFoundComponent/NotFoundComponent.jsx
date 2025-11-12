import { Link } from "react-router-dom";
import { HiHome } from "react-icons/hi";

function NotFoundComponent() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center p-8">
      <div className="card-diwali p-12 text-center max-w-lg">
        <div className="text-6xl mb-6 animate-glow flex justify-center">
          🪔
        </div>
        
        <h1 className="text-6xl font-bold text-red-600 mb-4">
          404
        </h1>
        
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          Page Not Found
        </h2>
        
        <p className="text-gray-600 mb-8 text-lg">
          The page you're looking for seems to have vanished like smoke from a diya.
        </p>
        
        <Link
          to="/"
          className="btn-diwali inline-flex items-center space-x-2 text-lg"
        >
          <HiHome className="h-5 w-5" />
          <span>Go Home</span>
        </Link>
      </div>
    </div>
  );
}

export default NotFoundComponent;