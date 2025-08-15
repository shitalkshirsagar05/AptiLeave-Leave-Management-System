import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { AuthFormData } from '../types';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<AuthFormData>({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    try {
      setLoading(true);
      await login(formData.email, formData.password);
      navigate('/dashboard');
    } catch (err) {
      setError((err as Error).message || 'Failed to log in');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (role: 'employee' | 'manager') => {
    setLoading(true);
    setError('');
    
    try {
      // Check if demo accounts exist, if not create them
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      
      let email = role === 'manager' ? 'manager@demo.com' : 'employee@demo.com';
      let password = 'demo1234';
      
      // Check if demo user already exists
      const demoUser = users.find((u: any) => u.email === email);
      
      if (!demoUser) {
        // Create demo user if it doesn't exist
        const newUser = {
          id: crypto.randomUUID(),
          name: role === 'manager' ? 'Demo Manager' : 'Demo Employee',
          email,
          password,
          role,
        };
        
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
      }
      
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError((err as Error).message || 'Failed to log in with demo account');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <i className="fas fa-leaf text-3xl text-black mr-3 animate-wiggle"></i>
          <h2 className="text-3xl font-bold text-black">
            Welcome Back
          </h2>
        </div>
        <p className="text-black text-lg">Sign in to manage your leaves effortlessly</p>
      </div>
      
      {error && (
        <div className="mb-6 p-4 bg-gradient-to-r from-coral/20 to-coral-light/20 text-black rounded-2xl text-sm border border-coral/30 animate-bounce-soft">
          <i className="fas fa-exclamation-triangle mr-2 text-black"></i>
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-6">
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
          <div className="flex justify-between items-center mb-2">
            <label htmlFor="password" className="form-label">
              <i className="fas fa-lock mr-2 text-black"></i>
              Password
            </label>
            <a href="#" className="text-sm text-black hover:text-black/80 font-medium transition-colors">
              <i className="fas fa-question-circle mr-1 text-black"></i>
              Forgot password?
            </a>
          </div>
          <div className="relative">
            <i className="fas fa-lock absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-400"></i>
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              name="password"
              required
              className="form-input pl-12 pr-12"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600 transition-colors"
            >
              <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
            </button>
          </div>
        </div>
        
        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary w-full text-lg py-4"
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <i className="fas fa-spinner animate-spin mr-2 text-black"></i>
              Signing in...
            </div>
          ) : (
            <>
              <i className="fas fa-sign-in-alt mr-2 text-black"></i>
              Sign In
            </>
          )}
        </button>
      </form>
      
      <div className="mt-8">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-mint/30"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-black font-medium">
              <i className="fas fa-magic mr-2 text-black"></i>
              Try demo accounts
            </span>
          </div>
        </div>
        
        <div className="mt-6 grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => handleDemoLogin('employee')}
            disabled={loading}
            className="btn btn-outline text-sm py-3"
          >
            <div className="flex items-center justify-center">
              <i className="fas fa-user text-black mr-2"></i>
              Demo Employee
            </div>
          </button>
          <button
            type="button"
            onClick={() => handleDemoLogin('manager')}
            disabled={loading}
            className="btn btn-outline text-sm py-3"
          >
            <div className="flex items-center justify-center">
              <i className="fas fa-user-tie text-black mr-2"></i>
              Demo Manager
            </div>
          </button>
        </div>
      </div>
      
      <p className="mt-8 text-center text-black">
        Don't have an account?{' '}
        <Link to="/register" className="font-semibold text-black hover:text-black/80 transition-colors">
          <i className="fas fa-user-plus mr-1 text-black"></i>
          Sign up here
        </Link>
      </p>
    </div>
  );
};

export default Login;