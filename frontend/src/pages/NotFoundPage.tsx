import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    // FIXED PADDING: Simplified the top and bottom padding to match the rest of the site
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 px-4 sm:px-6 lg:px-8 pt-20 md:pt-32 lg:pt-40 pb-12 lg:pb-20">
      <div className="text-center max-w-md lg:max-w-xl">
        
        {/* FIXED 404 TEXT: Max size is lg:text-8xl (96px) instead of 12rem (192px) */}
        <div className="font-display text-7xl md:text-8xl font-bold text-black mb-4 lg:mb-6 tracking-tighter">
          404
        </div>

        {/* FIXED TITLE: Max size is lg:text-4xl (36px) instead of text-5xl */}
        <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold tracking-tighter mb-4 lg:mb-6">
          Page Not Found
        </h1>

        {/* FIXED PARAGRAPH: Max size is md:text-base instead of xl:text-xl */}
        <p className="text-neutral-600 text-sm md:text-base mb-8 lg:mb-10">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <Link
          to="/"
          className="btn btn-primary"
        >
          Back to Home
        </Link>
        
      </div>
    </div>
  );
}