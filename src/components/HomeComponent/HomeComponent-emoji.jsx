import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import Chip from "@mui/material/Chip";
import HOC from "../../hoc/HigherOrderComponent";
import axios from "axios";
import { useState } from "react";
import "./HomeComponent.css";

const language = [
  {
    value: "English",
    label: "🇺🇸 English",
  },
  {
    value: "Hindi",
    label: "🇮🇳 Hindi",
  },
  {
    value: "Hinglish",
    label: "🌏 Hinglish",
  },
];

const tones = [
  {
    value: "Formal",
    label: "🎩 Formal",
  },
  {
    value: "Informal",
    label: "😊 Informal",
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
        `http://localhost:4000/api/v1/gemini/generate`,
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
    <main className="home-container">
      <div className="diwali-decorations">
        <div className="diya diya-1">🪔</div>
        <div className="diya diya-2">🪔</div>
        <div className="diya diya-3">🪔</div>
        <div className="sparkle sparkle-1">✨</div>
        <div className="sparkle sparkle-2">✨</div>
        <div className="sparkle sparkle-3">✨</div>
      </div>

      <div className="hero-section">
        <Typography variant="h3" component="h1" className="hero-title">
          ✨ Create Magical Diwali Greetings ✨
        </Typography>
        <Typography variant="h6" className="hero-subtitle">
          Generate personalized Diwali wishes with AI magic
        </Typography>
      </div>

      <Paper elevation={6} className="form-container">
        <form onSubmit={handleGenerate} className="greeting-form">
          <div className="form-header">
            <span className="form-icon">✨</span>
            <Typography variant="h5" className="form-title">
              Greeting Generator
            </Typography>
          </div>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <div className="form-fields">
            <TextField
              label="Recipient Name"
              variant="outlined"
              fullWidth
              value={formData.name}
              onChange={handleChange("name")}
              placeholder="Enter the name of the person"
              className="form-input"
              required
            />

            <TextField
              select
              label="Language"
              value={formData.language}
              onChange={handleChange("language")}
              fullWidth
              className="form-input"
              slotProps={{
                select: {
                  native: true,
                },
              }}
              helperText="Choose your preferred language"
            >
              {language.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </TextField>

            <TextField
              select
              label="Tone"
              value={formData.tone}
              onChange={handleChange("tone")}
              fullWidth
              className="form-input"
              slotProps={{
                select: {
                  native: true,
                },
              }}
              helperText="Select the tone of your message"
            >
              {tones.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </TextField>
          </div>

          <Button
            variant="contained"
            type="submit"
            size="large"
            disabled={loading}
            className="generate-button"
            startIcon={loading ? <CircularProgress size={20} /> : <span>✨</span>}
          >
            {loading ? "Generating..." : "Generate Greeting"}
          </Button>
        </form>
      </Paper>

      {greeting && (
        <Card className="greeting-card" elevation={8}>
          <CardContent>
            <div className="greeting-header">
              <Typography variant="h5" className="greeting-title">
                🎉 Your Diwali Greeting
              </Typography>
              <div className="greeting-actions">
                <Chip
                  label={copySuccess ? "✅ Copied!" : "📋 Copy"}
                  onClick={handleCopy}
                  color={copySuccess ? "success" : "primary"}
                  variant="outlined"
                  className="action-chip"
                />
                <Chip
                  label="📤 Share"
                  onClick={handleShare}
                  color="secondary"
                  variant="outlined"
                  className="action-chip"
                />
              </div>
            </div>
            <div className="greeting-content">
              <Typography variant="body1" className="greeting-text">
                {greeting}
              </Typography>
            </div>
            <div className="greeting-footer">
              <Chip label={`Language: ${formData.language}`} size="small" />
              <Chip label={`Tone: ${formData.tone}`} size="small" />
              <Chip label={`For: ${formData.name}`} size="small" />
            </div>
          </CardContent>
        </Card>
      )}
    </main>
  );
}

export default HOC(HomeComponent);