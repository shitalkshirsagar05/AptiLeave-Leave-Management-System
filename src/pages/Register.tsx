import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'employee' as 'employee' | 'manager',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match');
    }
    
    try {
      setLoading(true);
      await register(formData.name, formData.email, formData.password, formData.role);
      navigate('/dashboard');
    } catch (err) {
      setError((err as Error).message || 'Failed to create account');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <i className="fas fa-user-plus text-3xl text-black mr-3 animate-bounce-soft"></i>
          <h2 className="text-3xl font-bold text-black">
            Join AptiLeave
          </h2>
        </div>
        <p className="text-black text-lg">Create your account and start managing leaves smartly</p>
      </div>
      
      {error && (
        <div className="mb-6 p-4 bg-gradient-to-r from-coral/20 to-coral-light/20 text-black rounded-2xl text-sm border border-coral/30 animate-bounce-soft">
          <i className="fas fa-exclamation-triangle mr-2 text-black"></i>
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="form-label">
            <i className="fas fa-user mr-2 text-black"></i>
            Full Name
          </label>
          <div className="relative">
            <i className="fas fa-user absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-400"></i>
            <input
              id="name"
              type="text"
              name="name"
              required
              className="form-input pl-12"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
            />
          </div>
        </div>
        
        <div>
          <label htmlFor="email" className="form-label">
            <i className="fas fa-envelope mr-2 text-black"></i>
            Email Address
          </label>
          <div className="relative">
            <i className="fas fa-envelope absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-400"></i>
            <input
              id="email"
              type="email"
              name="email"
              required
              className="form-input pl-12"
              value={formData.email}
              onChange={handleChange}
              placeholder="your.email@example.com"
            />
          </div>
        </div>
        
        <div>
          <label htmlFor="password" className="form-label">
            <i className="fas fa-lock mr-2 text-black"></i>
            Password
          </label>
          <div className="relative">
            <i className="fas fa-lock absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-400"></i>
            <input
              id="password"
              type="password"
              name="password"
              required
              className="form-input pl-12"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
            />
          </div>
        </div>
        
        <div>
          <label htmlFor="confirmPassword" className="form-label">
            <i className="fas fa-lock mr-2 text-black"></i>
            Confirm Password
          </label>
          <div className="relative">
            <i className="fas fa-lock absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-400"></i>
            <input
              id="confirmPassword"
              type="password"
              name="confirmPassword"
              required
              className="form-input pl-12"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="••••••••"
            />
          </div>
        </div>
        
        <div>
          <label htmlFor="role" className="form-label">
            <i className="fas fa-briefcase mr-2 text-black"></i>
            Account Type
          </label>
          <div className="relative">
            <i className="fas fa-briefcase absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-400"></i>
            <select
              id="role"
              name="role"
              className="form-input pl-12"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="employee">
                Employee
              </option>
              <option value="manager">
                Manager
              </option>
            </select>
          </div>
        </div>
        
        <button
          type="submit"
          disabled={loading}
          className="btn btn-secondary w-full text-lg py-4"
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <i className="fas fa-spinner animate-spin mr-2 text-black"></i>
              Creating Account...
            </div>
          ) : (
            <>
              <i className="fas fa-user-plus mr-2 text-black"></i>
              Create Account
            </>
          )}
        </button>
      </form>
      
      <p className="mt-8 text-center text-black">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-black hover:text-black/80 transition-colors">
          <i className="fas fa-sign-in-alt mr-1 text-black"></i>
          Sign in
        </Link>
      </p>
    </div>
  );
};

export default Register;