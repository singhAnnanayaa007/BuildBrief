
import { useState } from "react";
import { ArrowRight, Lightbulb, Sparkles } from "lucide-react";

export default function IdeaForm({ onGenerate, loading = false }) {
  const [idea, setIdea] = useState("");
  const [branch, setBranch] = useState("CSE");
  const [experience, setExperience] = useState("Beginner");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (idea.trim().length < 8) {
      alert("Please enter at least 8 characters describing your idea.");
      return;
    }

    onGenerate({
      idea: idea.trim(),
      branch,
      experience,
    });
  };

  return (
    <form className="idea-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <div className="form-icon">
          <Lightbulb size={22} />
        </div>
        <div>
          <span className="section-eyebrow">START BUILDING</span>
          <h3>Describe your project idea</h3>
          <p>It doesn't have to be perfect. Start with a rough idea.</p>
        </div>
      </div>

      <label htmlFor="project-idea">Your project idea</label>

      <textarea
        id="project-idea"
        value={idea}
        onChange={(e) => setIdea(e.target.value)}
        placeholder="Example: I want to build a website that helps students find study partners..."
        maxLength={500}
        rows={5}
        required
      />

      <div className="character-count">
        {idea.length}/500 characters
      </div>

      <div className="form-options">
        <div>
          <label htmlFor="branch">Engineering branch</label>
          <select
            id="branch"
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
          >
            <option value="CSE">Computer Science (CSE)</option>
            <option value="IT">Information Technology (IT)</option>
            <option value="ECE">Electronics (ECE)</option>
            <option value="EEE">Electrical (EEE)</option>
            <option value="Mechanical">Mechanical</option>
            <option value="Civil">Civil</option>
          </select>
        </div>

        <div>
          <label htmlFor="experience">Your experience</label>
          <select
            id="experience"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="generate-button"
        disabled={loading || idea.trim().length < 8}
      >
        {loading ? (
          "Generating your blueprint..."
        ) : (
          <>
            <Sparkles size={18} />
            Generate my blueprint
            <ArrowRight size={18} />
          </>
        )}
      </button>
    </form>
  );
}
