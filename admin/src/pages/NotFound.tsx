import { Link } from 'react-router-dom';
import { GraduationCap, ArrowLeft, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <div className="relative mb-8">
          <h1 className="text-[120px] sm:text-[180px] font-bold text-primary/10 leading-none select-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary">
                <GraduationCap size={40} strokeWidth={1.75} />
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold text-black dark:text-white mb-3">
          Page Not Found
        </h2>
        <p className="text-body max-w-md mx-auto mb-8">
          The page you are looking for doesn't exist or has been moved.
          Please check the URL or go back to the dashboard.
        </p>

        <div className="flex items-center justify-center gap-4">
          <Link
            to="/"
            className="btn btn-primary"
          >
            <Home size={16} strokeWidth={1.75} />
            GO TO DASHBOARD
          </Link>
          <button
            onClick={() => window.history.back()}
            className="btn btn-secondary"
          >
            <ArrowLeft size={16} strokeWidth={1.75} />
            GO BACK
          </button>
        </div>
      </div>
    </div>
  );
}
