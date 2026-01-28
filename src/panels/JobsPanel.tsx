import React from "react";
import { useFluxPath } from "../store/FluxPathStore";

export const JobsPanel: React.FC = () => {
  const { jobs } = useFluxPath();

  return (
    <div className="fp-card fp-card-compact">
      <h2 className="fp-card-title">Jobs</h2>
      {jobs && jobs.jobs.length > 0 ? (
        <ul className="fp-job-list">
          {jobs.jobs.map((job) => (
            <li key={job.id} className="fp-job-item">
              <div className="fp-job-main">
                <span className="fp-job-name">{job.name}</span>
                <span className="fp-job-status fp-pill">{job.status}</span>
              </div>
              <div className="fp-job-progress">
                <div className="fp-job-progress-bar">
                  <div
                    className="fp-job-progress-fill"
                    style={{ width: `${job.progress * 100}%` }}
                  />
                </div>
                <span className="fp-job-progress-text">
                  {(job.progress * 100).toFixed(1)}%
                </span>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="fp-muted">No jobs in queue.</p>
      )}
    </div>
  );
};
