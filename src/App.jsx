 
  import { useEffect, useState } from "react";
  import {
    ArrowDown,
    ArrowRight,
    BrainCircuit,
    Lightbulb,
    Rocket,
    Sparkles,
    Target
  } from "lucide-react";

  import Header from "./components/Header";
  import IdeaForm from "./components/IdeaForm";
  import Blueprint from "./components/Blueprint";
  import { generateBlueprint } from "./utils/generator";

  import "./App.css";

  export default function App() {
    const [blueprint, setBlueprint] = useState(() => {
      try {
        const saved = localStorage.getItem("buildbrief-blueprint");
        return saved ? JSON.parse(saved) : null;
      } catch {
        return null;
      }
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
      if (blueprint) {
        localStorage.setItem(
          "buildbrief-blueprint",
          JSON.stringify(blueprint)
        );
      }
    }, [blueprint]);

    function handleGenerate(formData) {
      setLoading(true);
      setBlueprint(null);

      setTimeout(() => {
        const result = generateBlueprint(formData);
        setBlueprint(result);
        setLoading(false);

        setTimeout(() => {
          document.getElementById("blueprint")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }, 100);
      }, 600);
    }

    function handleReset() {
      setBlueprint(null);
      localStorage.removeItem("buildbrief-blueprint");

      document.getElementById("generator")?.scrollIntoView({
        behavior: "smooth"
      });
    }

    return (
      <div className="app">
        <Header />

        <main>
          <section className="hero" id="home">
            <div className="hero-content">
              <div className="hero-badge">
                <Sparkles size={14} />
                YOUR IDEAS, ENGINEERED
              </div>

              <h1>
                From random idea
                <br />
                to <span>real project.</span>
              </h1>

              <p>
                Stop wondering where to start. Turn your rough
                engineering ideas into structured project blueprints,
                complete with tech stacks, features and development
                roadmaps.
              </p>

              <div className="hero-actions">
                <a href="#generator" className="primary-button">
                  Build my project <ArrowRight size={17} />
                </a>

                <a href="#how-it-works" className="secondary-button">
                  How it works <ArrowDown size={16} />
                </a>
              </div>

              <div className="hero-note">
                <span className="online-dot" />
                Built for engineering students and curious builders
              </div>
            </div>

            <div className="hero-visual">
              <div className="visual-glow" />

              <div className="visual-card visual-card-main">
                <div className="visual-card-header">
                  <span className="visual-dot" />
                  <span className="visual-dot" />
                  <span className="visual-dot" />
                  <span className="visual-label">PROJECT BLUEPRINT</span>
                </div>

                <div className="visual-icon">
                  <BrainCircuit size={34} />
                </div>

                <h3>Smart project planning</h3>
                <p>Idea → Stack → Features → Roadmap</p>

                <div className="visual-progress">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>

                <div className="visual-tags">
                  <span>React</span>
                  <span>Node.js</span>
                  <span>MongoDB</span>
                </div>
              </div>

              <div className="floating-card floating-top">
                <Lightbulb size={18} />
                <span>Idea detected</span>
                <strong>Attendance system</strong>
              </div>

              <div className="floating-card floating-bottom">
                <Rocket size={18} />
                <span>Ready to build</span>
                <strong>4 development stages</strong>
              </div>
            </div>
          </section>

          <section className="generator-section" id="generator">
            <div className="section-intro">
              <span className="eyebrow">01 / START WITH AN IDEA</span>
              <h2>Let's build something.</h2>
              <p>
                It doesn't have to be a perfect idea. That's what
                we're here to help with.
              </p>
            </div>

            <div className="generator-layout">
              <div className="generator-side-note">
                <div className="side-note-icon">
                  <Target size={24} />
                </div>
                <h3>Start messy.</h3>
                <p>
                  Describe the problem you want to solve.
                  We'll help structure the solution.
                </p>

                <div className="side-note-item">
                  <span>01</span>
                  Your idea
                </div>
                <div className="side-note-item">
                  <span>02</span>
                  Your experience
                </div>
                <div className="side-note-item">
                  <span>03</span>
                  Your blueprint
                </div>
              </div>

              <IdeaForm
                onGenerate={handleGenerate}
                loading={loading}
              />
            </div>

            {loading && (
              <div className="loading-state">
                <div className="loader" />
                <h3>Building your blueprint...</h3>
                <p>Organising your idea into a development plan.</p>
              </div>
            )}

            {blueprint && !loading && (
              <div className="results-wrapper">
                <div className="results-heading">
                  <div>
                    <span className="eyebrow">02 / YOUR PROJECT PLAN</span>
                    <h2>Here's your starting point.</h2>
                  </div>

                  <button
                    className="reset-button"
                    onClick={handleReset}
                  >
                    Generate another
                  </button>
                </div>

                <Blueprint data={blueprint} />
              </div>
            )}
          </section>

          <section className="how-section" id="how-it-works">
            <div className="section-intro">
              <span className="eyebrow">02 / THE PROCESS</span>
              <h2>Less guessing. More building.</h2>
              <p>
                Three simple steps between having an idea
                and knowing what to build.
              </p>
            </div>

            <div className="steps-grid">
              <div className="step-card">
                <span className="step-number">01</span>
                <Lightbulb size={25} />
                <h3>Share your idea</h3>
                <p>
                  Describe what you want to build, your branch
                  and your current experience level.
                </p>
              </div>

              <div className="step-card">
                <span className="step-number">02</span>
                <BrainCircuit size={25} />
                <h3>Get a blueprint</h3>
                <p>
                  Get a suggested tech stack, feature list,
                  difficulty level and estimated duration.
                </p>
              </div>

              <div className="step-card">
                <span className="step-number">03</span>
                <Rocket size={25} />
                <h3>Start building</h3>
                <p>
                  Follow your roadmap, track progress
                  and export your project plan.
                </p>
              </div>
            </div>
          </section>

          <section className="features-section" id="features">
            <div className="section-intro">
              <span className="eyebrow">03 / WHY BUILDBRIEF</span>
              <h2>Everything starts with a plan.</h2>
            </div>

            <div className="feature-grid">
              <div className="feature-card">
                <Target size={22} />
                <h3>Structured ideas</h3>
                <p>Turn vague concepts into clear project objectives.</p>
              </div>

              <div className="feature-card">
                <BrainCircuit size={22} />
                <h3>Tech stack suggestions</h3>
                <p>Get a practical starting stack for your project.</p>
              </div>

              <div className="feature-card">
                <Rocket size={22} />
                <h3>Actionable roadmap</h3>
                <p>Break development into manageable stages.</p>
              </div>
            </div>
          </section>
        </main>

        <footer className="footer">
          <a href="#home" className="logo">
            <span className="logo-icon">
              <BrainCircuit size={19} />
            </span>
            BuildBrief<span className="logo-dot">.</span>
          </a>

          <p>Good ideas deserve to become real projects.</p>

          <span>© 2026 BuildBrief</span>
        </footer>
      </div>
    );
  }
