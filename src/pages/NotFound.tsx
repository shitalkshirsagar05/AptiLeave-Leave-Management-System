import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-mint via-sage-light to-peach-light flex flex-col items-center justify-center p-4">
      <div className="text-center animate-fade-in">
        <div className="mb-8">
          <i className="fas fa-leaf text-9xl text-black/30 animate-float"></i>
        </div>
        <h1 className="text-9xl font-bold text-black/50 mb-4">404</h1>
        <h2 className="text-3xl font-semibold mt-4 mb-6 text-black flex items-center justify-center">
          <i className="fas fa-search text-black mr-3"></i>
          Page Not Found
        </h2>
        <p className="text-black max-w-md mx-auto mb-8 flex items-center justify-center">
          <i className="fas fa-info-circle text-black mr-2"></i>
          We couldn't find the page you\'re looking for. Please check the URL or return to the dashboard.
        </p>
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-3 btn btn-primary px-8 py-4 text-lg"
        >
          <i className="fas fa-home text-black"></i>
          <span>Back to Dashboard</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;