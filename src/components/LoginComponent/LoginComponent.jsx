import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HiEye, HiEyeOff, HiSparkles } from "react-icons/hi";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { API_ENDPOINTS } from "../../config/api";

function LoginComponent() {
  const navigate = useNavigate();
  const [value, setValue] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showSignup, setShowSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [signupData, setSignupData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const handleChange = (prop) => (event) => {
    setValue({ ...value, [prop]: event.target.value });
    setError("");
  };

  const handleSignupChange = (prop) => (event) => {
    setSignupData({ ...signupData, [prop]: event.target.value });
    setError("");
  };

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        API_ENDPOINTS.USER.LOGIN,
        {
          email: value.email,
          password: value.password,
        },
        { withCredentials: true }
      );
      
      if (response.data.success && response.data.token) {
        // Store token in localStorage for cross-origin compatibility
        localStorage.setItem('token', response.data.token);
        document.cookie = `token=${response.data.token}; path=/; max-age=${7 * 24 * 60 * 60}`;
        navigate("/");
      }
    } catch (error) {
      setError(error.response?.data?.Message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        API_ENDPOINTS.USER.SIGNUP,
        signupData
      );
      
      if (response.data.Status === "success") {
        setShowSignup(false);
        setError("");
        setValue({ email: signupData.email, password: signupData.password });
      }
    } catch (error) {
      setError(error.response?.data?.Message || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 25%, #334155 50%, #475569 75%, #64748b 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated Background Elements */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `
          radial-gradient(circle at 20% 20%, rgba(255, 215, 0, 0.15) 0%, transparent 50%),
          radial-gradient(circle at 80% 80%, rgba(255, 107, 53, 0.15) 0%, transparent 50%),
          radial-gradient(circle at 40% 60%, rgba(220, 38, 38, 0.1) 0%, transparent 50%)
        `,
        animation: 'sparkle 4s ease-in-out infinite alternate'
      }}></div>
      
      {/* Floating Decorative Elements */}
      <div style={{ position: 'absolute', top: '10%', left: '10%', fontSize: '3rem', opacity: 0.7, animation: 'float 6s ease-in-out infinite' }}>🪔</div>
      <div style={{ position: 'absolute', top: '20%', right: '15%', fontSize: '2rem', opacity: 0.6, animation: 'sparkle 3s ease-in-out infinite', animationDelay: '1s' }}>✨</div>
      <div style={{ position: 'absolute', bottom: '25%', left: '20%', fontSize: '2.5rem', opacity: 0.5, animation: 'float 5s ease-in-out infinite', animationDelay: '2s' }}>🎆</div>
      <div style={{ position: 'absolute', bottom: '15%', right: '10%', fontSize: '3rem', opacity: 0.7, animation: 'glow 4s ease-in-out infinite alternate', animationDelay: '0.5s' }}>🪔</div>
      <div style={{ position: 'absolute', top: '50%', left: '25%', fontSize: '1.5rem', opacity: 0.4, animation: 'sparkle 4s ease-in-out infinite', animationDelay: '1.5s' }}>✨</div>
      <div style={{ position: 'absolute', top: '35%', right: '30%', fontSize: '2rem', opacity: 0.5, animation: 'float 7s ease-in-out infinite', animationDelay: '3s' }}>🎇</div>

      {/* Premium Login Card */}
      <div style={{
        background: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
        backdropFilter: 'blur(20px)',
        borderRadius: '32px',
        boxShadow: `
          0 32px 64px -12px rgba(0, 0, 0, 0.25),
          0 0 0 1px rgba(255, 255, 255, 0.05),
          inset 0 1px 0 rgba(255, 255, 255, 0.1)
        `,
        padding: window.innerWidth < 640 ? '2rem' : '3rem',
        width: '100%',
        maxWidth: '32rem',
        position: 'relative',
        zIndex: 10,
        border: '2px solid rgba(255, 215, 0, 0.2)',
        overflow: 'hidden',
        boxSizing: 'border-box',
        margin: '0 auto'
      }}>
        {/* Card Top Accent */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '6px',
          background: 'linear-gradient(90deg, #f97316, #fbbf24, #ef4444, #f97316)',
          borderRadius: '32px 32px 0 0'
        }}></div>
        
        {/* Decorative Corner Elements */}
        <div style={{
          position: 'absolute',
          top: '-10px',
          right: '-10px',
          width: '60px',
          height: '60px',
          background: 'linear-gradient(135deg, #fbbf24, #f97316)',
          borderRadius: '50%',
          opacity: 0.1,
          animation: 'glow 3s ease-in-out infinite alternate'
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '-15px',
          left: '-15px',
          width: '80px',
          height: '80px',
          background: 'linear-gradient(135deg, #ef4444, #dc2626)',
          borderRadius: '50%',
          opacity: 0.08,
          animation: 'float 4s ease-in-out infinite'
        }}></div>
        {/* Premium Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '1.5rem',
            padding: '1rem',
            background: 'linear-gradient(135deg, #fff7ed 0%, #fed7aa 100%)',
            borderRadius: '20px',
            border: '1px solid rgba(251, 146, 60, 0.2)'
          }}>
            <div style={{
              fontSize: '3rem',
              animation: 'glow 2s ease-in-out infinite alternate',
              filter: 'drop-shadow(0 4px 8px rgba(255, 215, 0, 0.3))'
            }}>🪔</div>
            <h1 style={{
              fontSize: '2.5rem',
              fontWeight: '800',
              background: 'linear-gradient(135deg, #f97316 0%, #fbbf24 50%, #ef4444 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              margin: 0,
              textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
            }}>
              Diwali Greetings
            </h1>
          </div>
          <p style={{
            color: '#64748b',
            fontSize: '1.125rem',
            fontWeight: '500',
            margin: 0,
            lineHeight: '1.6'
          }}>
            ✨ Create personalized Diwali wishes with AI magic ✨
          </p>
        </div>

        {/* Premium Error Alert */}
        {error && (
          <div style={{
            background: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
            border: '2px solid #fca5a5',
            borderRadius: '16px',
            padding: '1rem 1.5rem',
            marginBottom: '2rem',
            boxShadow: '0 4px 6px rgba(239, 68, 68, 0.1)'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}>
              <span style={{ fontSize: '1.25rem' }}>⚠️</span>
              <span style={{
                color: '#dc2626',
                fontWeight: '600',
                fontSize: '0.95rem'
              }}>{error}</span>
            </div>
          </div>
        )}

        {/* Premium Login Form */}
        {!showSignup ? (
          <form onSubmit={handleOnSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
              <label style={{
                display: 'block',
                fontSize: '1rem',
                fontWeight: '600',
                color: '#374151',
                marginBottom: '0.75rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                📧 Email Address
              </label>
              <input
                type="email"
                value={value.email}
                onChange={handleChange("email")}
                style={{
                  width: '100%',
                  padding: '1rem 1.5rem',
                  borderRadius: '16px',
                  border: '2px solid #e5e7eb',
                  outline: 'none',
                  transition: 'all 0.3s ease',
                  fontSize: '1.1rem',
                  background: 'linear-gradient(145deg, #ffffff 0%, #f9fafb 100%)',
                  boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.06)',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#f97316';
                  e.target.style.boxShadow = '0 0 0 4px rgba(249, 115, 22, 0.1), inset 0 2px 4px rgba(0, 0, 0, 0.06)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e5e7eb';
                  e.target.style.boxShadow = 'inset 0 2px 4px rgba(0, 0, 0, 0.06)';
                }}
                placeholder="Enter your email address"
                required
              />
            </div>

            <div>
              <label style={{
                display: 'block',
                fontSize: '1rem',
                fontWeight: '600',
                color: '#374151',
                marginBottom: '0.75rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                🔒 Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? "text" : "password"}
                  value={value.password}
                  onChange={handleChange("password")}
                  style={{
                    width: '100%',
                    padding: '1rem 3.5rem 1rem 1.5rem',
                    borderRadius: '16px',
                    border: '2px solid #e5e7eb',
                    outline: 'none',
                    transition: 'all 0.3s ease',
                    fontSize: '1.1rem',
                    background: 'linear-gradient(145deg, #ffffff 0%, #f9fafb 100%)',
                    boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.06)',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#f97316';
                    e.target.style.boxShadow = '0 0 0 4px rgba(249, 115, 22, 0.1), inset 0 2px 4px rgba(0, 0, 0, 0.06)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e5e7eb';
                    e.target.style.boxShadow = 'inset 0 2px 4px rgba(0, 0, 0, 0.06)';
                  }}
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '1rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: '#6b7280',
                    cursor: 'pointer',
                    padding: '0.5rem',
                    borderRadius: '8px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.color = '#374151';
                    e.target.style.background = 'rgba(249, 115, 22, 0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = '#6b7280';
                    e.target.style.background = 'none';
                  }}
                >
                  {showPassword ? <HiEyeOff style={{ fontSize: '1.25rem' }} /> : <HiEye style={{ fontSize: '1.25rem' }} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
                padding: '1.25rem 2rem',
                fontSize: '1.125rem',
                fontWeight: '700',
                color: 'white',
                background: loading 
                  ? 'linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)'
                  : 'linear-gradient(135deg, #f97316 0%, #ea580c 50%, #dc2626 100%)',
                border: 'none',
                borderRadius: '16px',
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: loading 
                  ? '0 4px 6px rgba(0, 0, 0, 0.1)'
                  : '0 12px 24px rgba(249, 115, 22, 0.4)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.target.style.transform = 'translateY(-3px)';
                  e.target.style.boxShadow = '0 16px 32px rgba(249, 115, 22, 0.5)';
                }
              }}
              onMouseLeave={(e) => {
                if (!loading) {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 12px 24px rgba(249, 115, 22, 0.4)';
                }
              }}
            >
              {loading ? (
                <AiOutlineLoading3Quarters style={{ 
                  fontSize: '1.25rem',
                  animation: 'spin 1s linear infinite'
                }} />
              ) : (
                <HiSparkles style={{ fontSize: '1.25rem' }} />
              )}
              <span>{loading ? "Signing In..." : "✨ Sign In ✨"}</span>
            </button>

            <div style={{ textAlign: 'center' }}>
              <button
                type="button"
                onClick={() => setShowSignup(true)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#dc2626',
                  fontWeight: '600',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '12px',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(249, 115, 22, 0.1)';
                  e.target.style.color = '#ea580c';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'none';
                  e.target.style.color = '#dc2626';
                }}
              >
                Don't have an account? <strong>Sign up here</strong> 🚀
              </button>
            </div>
          </form>
        ) : (
          /* Premium Signup Form */
          <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ 
              display: 'flex', 
              flexDirection: window.innerWidth < 640 ? 'column' : 'row',
              gap: '1.5rem',
              width: '100%'
            }}>
              <div style={{ flex: 1 }}>
                <label style={{
                  display: 'block',
                  fontSize: '0.95rem',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  👤 First Name
                </label>
                <input
                  type="text"
                  value={signupData.firstName}
                  onChange={handleSignupChange("firstName")}
                  style={{
                    width: '100%',
                    padding: '1rem 1.25rem',
                    borderRadius: '16px',
                    border: '2px solid #e5e7eb',
                    outline: 'none',
                    transition: 'all 0.3s ease',
                    fontSize: '1rem',
                    background: 'linear-gradient(145deg, #ffffff 0%, #f9fafb 100%)',
                    boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.06)',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#f97316';
                    e.target.style.boxShadow = '0 0 0 4px rgba(249, 115, 22, 0.1), inset 0 2px 4px rgba(0, 0, 0, 0.06)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e5e7eb';
                    e.target.style.boxShadow = 'inset 0 2px 4px rgba(0, 0, 0, 0.06)';
                  }}
                  placeholder="First name"
                  required
                />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{
                  display: 'block',
                  fontSize: '0.95rem',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  👤 Last Name
                </label>
                <input
                  type="text"
                  value={signupData.lastName}
                  onChange={handleSignupChange("lastName")}
                  style={{
                    width: '100%',
                    padding: '1rem 1.25rem',
                    borderRadius: '16px',
                    border: '2px solid #e5e7eb',
                    outline: 'none',
                    transition: 'all 0.3s ease',
                    fontSize: '1rem',
                    background: 'linear-gradient(145deg, #ffffff 0%, #f9fafb 100%)',
                    boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.06)',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#f97316';
                    e.target.style.boxShadow = '0 0 0 4px rgba(249, 115, 22, 0.1), inset 0 2px 4px rgba(0, 0, 0, 0.06)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e5e7eb';
                    e.target.style.boxShadow = 'inset 0 2px 4px rgba(0, 0, 0, 0.06)';
                  }}
                  placeholder="Last name"
                  required
                />
              </div>
            </div>

            <div>
              <label style={{
                display: 'block',
                fontSize: '1rem',
                fontWeight: '600',
                color: '#374151',
                marginBottom: '0.75rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                📧 Email Address
              </label>
              <input
                type="email"
                value={signupData.email}
                onChange={handleSignupChange("email")}
                style={{
                  width: '100%',
                  padding: '1rem 1.5rem',
                  borderRadius: '16px',
                  border: '2px solid #e5e7eb',
                  outline: 'none',
                  transition: 'all 0.3s ease',
                  fontSize: '1.1rem',
                  background: 'linear-gradient(145deg, #ffffff 0%, #f9fafb 100%)',
                  boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.06)',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#f97316';
                  e.target.style.boxShadow = '0 0 0 4px rgba(249, 115, 22, 0.1), inset 0 2px 4px rgba(0, 0, 0, 0.06)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e5e7eb';
                  e.target.style.boxShadow = 'inset 0 2px 4px rgba(0, 0, 0, 0.06)';
                }}
                placeholder="Enter your email address"
                required
              />
            </div>

            <div>
              <label style={{
                display: 'block',
                fontSize: '1rem',
                fontWeight: '600',
                color: '#374151',
                marginBottom: '0.75rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                🔒 Create Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? "text" : "password"}
                  value={signupData.password}
                  onChange={handleSignupChange("password")}
                  style={{
                    width: '100%',
                    padding: '1rem 3.5rem 1rem 1.5rem',
                    borderRadius: '16px',
                    border: '2px solid #e5e7eb',
                    outline: 'none',
                    transition: 'all 0.3s ease',
                    fontSize: '1.1rem',
                    background: 'linear-gradient(145deg, #ffffff 0%, #f9fafb 100%)',
                    boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.06)',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#f97316';
                    e.target.style.boxShadow = '0 0 0 4px rgba(249, 115, 22, 0.1), inset 0 2px 4px rgba(0, 0, 0, 0.06)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e5e7eb';
                    e.target.style.boxShadow = 'inset 0 2px 4px rgba(0, 0, 0, 0.06)';
                  }}
                  placeholder="Create a strong password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '1rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: '#6b7280',
                    cursor: 'pointer',
                    padding: '0.5rem',
                    borderRadius: '8px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.color = '#374151';
                    e.target.style.background = 'rgba(249, 115, 22, 0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = '#6b7280';
                    e.target.style.background = 'none';
                  }}
                >
                  {showPassword ? <HiEyeOff style={{ fontSize: '1.25rem' }} /> : <HiEye style={{ fontSize: '1.25rem' }} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
                padding: '1.25rem 2rem',
                fontSize: '1.125rem',
                fontWeight: '700',
                color: 'white',
                background: loading 
                  ? 'linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)'
                  : 'linear-gradient(135deg, #10b981 0%, #059669 50%, #047857 100%)',
                border: 'none',
                borderRadius: '16px',
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: loading 
                  ? '0 4px 6px rgba(0, 0, 0, 0.1)'
                  : '0 12px 24px rgba(16, 185, 129, 0.4)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.target.style.transform = 'translateY(-3px)';
                  e.target.style.boxShadow = '0 16px 32px rgba(16, 185, 129, 0.5)';
                }
              }}
              onMouseLeave={(e) => {
                if (!loading) {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 12px 24px rgba(16, 185, 129, 0.4)';
                }
              }}
            >
              {loading ? (
                <AiOutlineLoading3Quarters style={{ 
                  fontSize: '1.25rem',
                  animation: 'spin 1s linear infinite'
                }} />
              ) : (
                <HiSparkles style={{ fontSize: '1.25rem' }} />
              )}
              <span>{loading ? "Creating Account..." : "🚀 Create Account 🚀"}</span>
            </button>

            <div style={{ textAlign: 'center' }}>
              <button
                type="button"
                onClick={() => setShowSignup(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#dc2626',
                  fontWeight: '600',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '12px',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(249, 115, 22, 0.1)';
                  e.target.style.color = '#ea580c';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'none';
                  e.target.style.color = '#dc2626';
                }}
              >
                Already have an account? <strong>Sign in here</strong> ✨
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
export default LoginComponent;
