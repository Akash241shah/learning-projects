import { Search } from "lucide-react";

function EmptyState({ search, showSaved, onReset }) {
  return (
    <div className="empty-state">

      <Search size={40} />

      <h2>No jobs found</h2>

      <p>
        {search
          ? "Try searching for another company or job title."
          : showSaved
            ? "You haven't saved any jobs yet."
            : "No jobs are currently available."}
      </p>

      <button onClick={onReset}>
        View all jobs
      </button>

    </div>
  );
}

export default EmptyState;