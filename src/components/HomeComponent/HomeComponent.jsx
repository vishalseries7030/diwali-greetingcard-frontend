import axios from "axios";
import { useState } from "react";
import { HiSparkles, HiClipboardCopy, HiShare } from "react-icons/hi";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { FaLanguage, FaUserTie, FaSmile } from "react-icons/fa";
import HOC from "../../hoc/HigherOrderComponent";
import { API_ENDPOINTS } from "../../config/api";

const language = [
  {
    value: "English",
    label: "English",
    flag: "🇺🇸",
  },
  {
    value: "Hindi",
    label: "Hindi",
    flag: "🇮🇳",
  },
  {
    value: "Hinglish",
    label: "Hinglish",
    flag: "🌏",
  },
];

const tones = [
  {
    value: "Formal",
    label: "Formal",
    icon: FaUserTie,
  },
  {
    value: "Informal",
    label: "Informal",
    icon: FaSmile,
  },
];

function HomeComponent() {
  const [formData, setFormData] = useState({
    name: "",
    language: "English",
    tone: "Formal",
  });
  const [greeting, setGreeting] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copySuccess, setCopySuccess] = useState(false);

  const handleChange = (prop) => (event) => {
    setFormData({ ...formData, [prop]: event.target.value });
    setError("");
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setError("Please enter a recipient name");
      return;
    }

    setLoading(true);
    setError("");
    setGreeting("");

    try {
      const response = await axios.post(
        API_ENDPOINTS.GEMINI.GENERATE,
        {
          name: formData.name,
          language: formData.language,
          tone: formData.tone,
        },
        { withCredentials: true }
      );

      if (response.data.data) {
        setGreeting(response.data.data);
      }
    } catch (error) {
      setError(error.response?.data?.Message || "Failed to generate greeting. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(greeting);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Diwali Greeting",
          text: greeting,
        });
      } catch (err) {
        console.error("Error sharing:", err);
      }
    } else {
      handleCopy();
    }
  };

  return (
    <main 
      className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden"
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #312e81 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 text-4xl animate-glow">🪔</div>
        <div className="absolute top-20 right-20 text-3xl animate-sparkle">✨</div>
        <div className="absolute bottom-20 left-20 text-3xl animate-float">🎆</div>
        <div className="absolute bottom-10 right-10 text-4xl animate-glow">🪔</div>
        <div className="absolute top-1/2 left-1/4 text-2xl animate-sparkle">✨</div>
        <div className="absolute top-1/3 right-1/3 text-2xl animate-float">🎇</div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 
            className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-orange-400 via-yellow-400 to-red-500 bg-clip-text text-transparent mb-4"
            style={{
              fontSize: '3rem',
              fontWeight: 'bold',
              background: 'linear-gradient(to right, #fb923c, #fbbf24, #ef4444)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '1rem'
            }}
          >
            ✨ Create Magical Diwali Greetings ✨
          </h1>
          <p 
            className="text-xl text-gray-300 max-w-2xl mx-auto"
            style={{
              fontSize: '1.25rem',
              color: '#d1d5db',
              maxWidth: '42rem',
              margin: '0 auto'
            }}
          >
            Generate personalized Diwali wishes with AI magic
          </p>
        </div>

        {/* Form Container */}
        <div style={{
          background: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
          backdropFilter: 'blur(20px)',
          borderRadius: '24px',
          boxShadow: '0 32px 64px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.05)',
          padding: window.innerWidth < 640 ? '2rem' : '2.5rem',
          maxWidth: '42rem',
          width: '100%',
          margin: '0 auto 2rem',
          border: '2px solid rgba(255, 215, 0, 0.3)',
          position: 'relative',
          overflow: 'hidden',
          boxSizing: 'border-box'
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: 'linear-gradient(90deg, #ff6b35, #ffd700, #ff6b35)',
            borderRadius: '24px 24px 0 0'
          }}></div>
          <form onSubmit={handleGenerate} className="space-y-8">
            {/* Form Header */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem',
              marginBottom: '2rem',
              padding: '1.5rem',
              background: 'linear-gradient(135deg, #fff7ed 0%, #fed7aa 100%)',
              borderRadius: '16px',
              border: '1px solid rgba(251, 146, 60, 0.2)'
            }}>
              <HiSparkles style={{ 
                fontSize: '2rem', 
                color: '#ea580c',
                filter: 'drop-shadow(0 2px 4px rgba(234, 88, 12, 0.3))'
              }} />
              <h2 style={{
                fontSize: '1.875rem',
                fontWeight: '700',
                color: '#1f2937',
                margin: 0,
                textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)'
              }}>
                ✨ AI Greeting Generator ✨
              </h2>
            </div>

            {/* Error Alert */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                <div className="flex items-center">
                  <span className="text-sm">{error}</span>
                </div>
              </div>
            )}

            {/* Form Fields */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>
              {/* Recipient Name */}
              <div style={{ width: '100%' }}>
                <label style={{
                  display: 'block',
                  fontSize: '0.95rem',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  👤 Recipient Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={handleChange("name")}
                  style={{
                    width: '100%',
                    padding: '1rem 1.25rem',
                    borderRadius: '12px',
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
                  placeholder="Enter the name of the person"
                  required
                />
              </div>

              {/* Language Selection */}
              <div style={{ width: '100%' }}>
                <label style={{
                  display: 'flex',
                  alignItems: 'center',
                  fontSize: '0.95rem',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  <FaLanguage style={{ marginRight: '0.5rem', color: '#f97316' }} />
                  Language
                </label>
                <select
                  value={formData.language}
                  onChange={handleChange("language")}
                  style={{
                    width: '100%',
                    padding: '1rem 1.25rem',
                    borderRadius: '12px',
                    border: '2px solid #e5e7eb',
                    outline: 'none',
                    transition: 'all 0.3s ease',
                    fontSize: '1rem',
                    background: 'linear-gradient(145deg, #ffffff 0%, #f9fafb 100%)',
                    boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.06)',
                    cursor: 'pointer',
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
                >
                  {language.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.flag} {option.label}
                    </option>
                  ))}
                </select>
                <p style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.5rem' }}>
                  Choose your preferred language for the greeting
                </p>
              </div>

              {/* Tone Selection */}
              <div style={{ width: '100%' }}>
                <label style={{
                  display: 'block',
                  fontSize: '0.95rem',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '1rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  🎭 Tone Style
                </label>
                <div style={{ 
                  display: 'flex', 
                  flexDirection: window.innerWidth < 640 ? 'column' : 'row',
                  gap: '1rem',
                  width: '100%'
                }}>
                  {tones.map((option) => {
                    const IconComponent = option.icon;
                    const isSelected = formData.tone === option.value;
                    return (
                      <label
                        key={option.value}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.75rem',
                          padding: '1rem 1.25rem',
                          borderRadius: '12px',
                          border: `2px solid ${isSelected ? '#f97316' : '#e5e7eb'}`,
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          background: isSelected 
                            ? 'linear-gradient(135deg, #fff7ed 0%, #fed7aa 100%)' 
                            : 'linear-gradient(145deg, #ffffff 0%, #f9fafb 100%)',
                          boxShadow: isSelected 
                            ? '0 6px 20px rgba(249, 115, 22, 0.25)' 
                            : '0 2px 4px rgba(0, 0, 0, 0.05)',
                          transform: isSelected ? 'translateY(-1px)' : 'translateY(0)',
                          flex: 1,
                          boxSizing: 'border-box'
                        }}
                        onMouseEnter={(e) => {
                          if (!isSelected) {
                            e.target.style.borderColor = '#fb923c';
                            e.target.style.transform = 'translateY(-1px)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isSelected) {
                            e.target.style.borderColor = '#e5e7eb';
                            e.target.style.transform = 'translateY(0)';
                          }
                        }}
                      >
                        <input
                          type="radio"
                          name="tone"
                          value={option.value}
                          checked={isSelected}
                          onChange={handleChange("tone")}
                          style={{ display: 'none' }}
                        />
                        <IconComponent style={{ 
                          fontSize: '1.5rem', 
                          color: isSelected ? '#ea580c' : '#f97316'
                        }} />
                        <span style={{ 
                          fontWeight: '600',
                          color: isSelected ? '#ea580c' : '#374151',
                          fontSize: '1.1rem'
                        }}>
                          {option.label}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Generate Button */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                padding: '1rem 1.5rem',
                fontSize: '1.1rem',
                fontWeight: '700',
                color: 'white',
                background: loading 
                  ? 'linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)'
                  : 'linear-gradient(135deg, #f97316 0%, #ea580c 50%, #dc2626 100%)',
                border: 'none',
                borderRadius: '12px',
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: loading 
                  ? '0 4px 6px rgba(0, 0, 0, 0.1)'
                  : '0 8px 20px rgba(249, 115, 22, 0.4)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                position: 'relative',
                overflow: 'hidden',
                boxSizing: 'border-box',
                marginTop: '1.5rem'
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
              <div style={{
                position: 'absolute',
                top: 0,
                left: '-100%',
                width: '100%',
                height: '100%',
                background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)',
                animation: loading ? 'none' : 'shimmer 2s infinite'
              }}></div>
              {loading ? (
                <AiOutlineLoading3Quarters style={{ 
                  fontSize: '1.5rem',
                  animation: 'spin 1s linear infinite'
                }} />
              ) : (
                <HiSparkles style={{ fontSize: '1.5rem' }} />
              )}
              <span>{loading ? "Generating Magic..." : "✨ Generate Greeting ✨"}</span>
            </button>
          </form>
        </div>

        {/* Greeting Display */}
        {greeting && (
          <div style={{
            background: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
            backdropFilter: 'blur(20px)',
            borderRadius: '24px',
            boxShadow: '0 32px 64px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.05)',
            padding: window.innerWidth < 640 ? '2rem' : '2.5rem',
            maxWidth: '42rem',
            width: '100%',
            margin: '0 auto',
            border: '2px solid rgba(255, 215, 0, 0.3)',
            position: 'relative',
            overflow: 'hidden',
            boxSizing: 'border-box'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: 'linear-gradient(90deg, #10b981, #fbbf24, #ef4444)',
              borderRadius: '24px 24px 0 0'
            }}></div>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              marginBottom: '1.5rem'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem'
              }}>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: '#dc2626',
                  margin: 0,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  🎉 Your Diwali Greeting
                </h3>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <button
                    onClick={handleCopy}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.5rem 1rem',
                      borderRadius: '8px',
                      border: `2px solid ${copySuccess ? '#10b981' : '#f97316'}`,
                      background: copySuccess 
                        ? 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)'
                        : 'linear-gradient(135deg, #fff7ed 0%, #fed7aa 100%)',
                      color: copySuccess ? '#065f46' : '#ea580c',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      fontWeight: '600',
                      fontSize: '0.875rem'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = copySuccess 
                        ? '0 8px 25px rgba(16, 185, 129, 0.25)'
                        : '0 8px 25px rgba(249, 115, 22, 0.25)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    <HiClipboardCopy style={{ fontSize: '1.25rem' }} />
                    <span>{copySuccess ? "✅ Copied!" : "📋 Copy"}</span>
                  </button>
                  <button
                    onClick={handleShare}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.5rem 1rem',
                      borderRadius: '8px',
                      border: '2px solid #eab308',
                      background: 'linear-gradient(135deg, #fefce8 0%, #fef3c7 100%)',
                      color: '#a16207',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      fontWeight: '600',
                      fontSize: '0.875rem'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 8px 25px rgba(234, 179, 8, 0.25)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    <HiShare style={{ fontSize: '1.25rem' }} />
                    <span>📤 Share</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Greeting Content */}
            <div style={{
              background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 50%, #fed7aa 100%)',
              borderRadius: '16px',
              padding: window.innerWidth < 640 ? '1.5rem' : '2rem',
              marginBottom: '1.5rem',
              border: '2px solid #fbbf24',
              position: 'relative',
              boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.06)'
            }}>
              <div style={{
                position: 'absolute',
                top: '-8px',
                right: '-8px',
                fontSize: '2rem',
                background: 'white',
                borderRadius: '50%',
                padding: '0.25rem',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                border: '1px solid #fbbf24'
              }}>🪔</div>
              <div style={{
                position: 'absolute',
                top: '0.5rem',
                left: '0.5rem',
                fontSize: '1rem',
                opacity: 0.3
              }}>✨</div>
              <div style={{
                position: 'absolute',
                bottom: '0.5rem',
                right: '1rem',
                fontSize: '1rem',
                opacity: 0.3
              }}>🎆</div>
              <p style={{
                fontSize: '1.1rem',
                lineHeight: '1.6',
                color: '#374151',
                whiteSpace: 'pre-wrap',
                margin: 0,
                fontWeight: '500',
                textAlign: 'center',
                fontFamily: 'Georgia, serif'
              }}>
                {greeting}
              </p>
            </div>

            {/* Greeting Info */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              justifyContent: 'center'
            }}>
              <span style={{
                padding: '0.5rem 1rem',
                background: 'linear-gradient(135deg, #fff7ed 0%, #fed7aa 100%)',
                color: '#dc2626',
                borderRadius: '20px',
                fontSize: '0.875rem',
                fontWeight: '600',
                border: '1px solid #fb923c',
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)'
              }}>
                🌍 Language: {formData.language}
              </span>
              <span style={{
                padding: '0.5rem 1rem',
                background: 'linear-gradient(135deg, #fefce8 0%, #fef3c7 100%)',
                color: '#a16207',
                borderRadius: '20px',
                fontSize: '0.875rem',
                fontWeight: '600',
                border: '1px solid #eab308',
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)'
              }}>
                🎭 Tone: {formData.tone}
              </span>
              <span style={{
                padding: '0.5rem 1rem',
                background: 'linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 100%)',
                color: '#7c3aed',
                borderRadius: '20px',
                fontSize: '0.875rem',
                fontWeight: '600',
                border: '1px solid #a855f7',
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)'
              }}>
                👤 For: {formData.name}
              </span>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
export default HOC(HomeComponent);
