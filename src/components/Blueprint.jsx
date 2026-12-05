
import {
  Download,
  Clock3,
  Gauge,
  Layers3,
  CheckCircle2
} from "lucide-react";

import Roadmap from "./Roadmap";

export default function Blueprint({ data }) {
  if (!data) return null;

  function downloadBlueprint() {
    const content = `
BUILDBRIEF - PROJECT BLUEPRINT
================================

PROJECT: ${data.title}
CATEGORY: ${data.category}

YOUR ORIGINAL IDEA:
${data.originalIdea || "Not provided"}

BRANCH: ${data.branch}
EXPERIENCE LEVEL: ${data.level}
DIFFICULTY: ${data.complexity}
ESTIMATED DURATION: ${data.duration}

PROJECT OVERVIEW:
${data.description}

RECOMMENDED TECH STACK:
${data.stack.map(item => `- ${item.name}: ${item.role}`).join("\n")}

SUGGESTED FEATURES:
${data.features.map(item => `- ${item}`).join("\n")}

DEVELOPMENT ROADMAP:
${data.roadmap.map((stage, index) =>
  `${index + 1}. ${stage.title}\n${stage.tasks.map(task => `   - ${task}`).join("\n")}`
).join("\n\n")}

Generated using BuildBrief.
`;

    const blob = new Blob([content], {
      type: "text/plain"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "BuildBrief-Project-Blueprint.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  }

  return (
    <section className="blueprint" id="blueprint">
      <div className="blueprint-top">
        <div>
          <span className="eyebrow">YOUR BLUEPRINT IS READY</span>
          <h2>{data.title}</h2>
          <p>{data.description}</p>
        </div>

        <button
          className="download-button"
          onClick={downloadBlueprint}
        >
          <Download size={17} />
          Export blueprint
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <Gauge size={20} />
          <span>Difficulty</span>
          <strong>{data.complexity}</strong>
        </div>

        <div className="stat-card">
          <Clock3 size={20} />
          <span>Estimated time</span>
          <strong>{data.duration}</strong>
        </div>

        <div className="stat-card">
          <Layers3 size={20} />
          <span>Category</span>
          <strong>{data.category}</strong>
        </div>
      </div>

      <div className="blueprint-content">
        <div className="blueprint-panel">
          <span className="eyebrow">TECHNOLOGY</span>
          <h3>Recommended tech stack</h3>

          <div className="stack-list">
            {data.stack.map((item) => (
              <div className="stack-item" key={item.name}>
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </div>
                <CheckCircle2 size={18} />
              </div>
            ))}
          </div>
        </div>

        <div className="blueprint-panel">
          <span className="eyebrow">PROJECT SCOPE</span>
          <h3>Suggested features</h3>

          <div className="feature-list">
            {data.features.map((feature, index) => (
              <div className="feature-item" key={index}>
                <CheckCircle2 size={17} />
                <span>{feature}</span>
              </div>
            ))}
          </div>

          {data.branchTools && (
            <div className="branch-tools">
              <h4>Additional tools for {data.branch}</h4>
              <div className="tool-tags">
                {data.branchTools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="blueprint-panel roadmap-panel">
        <Roadmap roadmap={data.roadmap} />
      </div>
    </section>
  );
}
