
import { useState } from "react";
import { CheckCircle2, Circle, ListChecks } from "lucide-react";

export default function Roadmap({ roadmap = [] }) {
  const [completed, setCompleted] = useState([]);

  const toggleTask = (index) => {
    setCompleted((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };

  const progress =
    roadmap.length === 0
      ? 0
      : Math.round((completed.length / roadmap.length) * 100);

  return (
    <div className="roadmap-content">
      <div className="roadmap-heading">
        <div>
          <span className="section-eyebrow">YOUR ACTION PLAN</span>
          <h3>Project Roadmap</h3>
        </div>

        <span className="roadmap-progress">{progress}% complete</span>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="roadmap-list">
        {roadmap.map((task, index) => {
          const isCompleted = completed.includes(index);

          return (
            <button
              type="button"
              className={`roadmap-task ${isCompleted ? "completed" : ""}`}
              key={index}
              onClick={() => toggleTask(index)}
            >
              {isCompleted ? (
                <CheckCircle2 size={20} />
              ) : (
                <Circle size={20} />
              )}

              <span>{typeof task === "string" ? task : task.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
