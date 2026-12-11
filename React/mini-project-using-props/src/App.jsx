
import "./App.css";
import DashboardHeader from "./components/DashboardHeader";
import SearchBar from "./components/SearchBar";
import FilterButtons from "./components/FilterButtons";
import EmptyState from "./components/EmptyState";
import JobModal from "./components/JobModal";
import JobCard from "./components/JobCard";
import jobs from "./data/jobs";
import { useState, useEffect } from "react";

function App() {

  const [savedJobs, setSavedJobs] = useState(() => {
    try {
      const storedJobs = localStorage.getItem("savedJobs");

      const parsedJobs = storedJobs
        ? JSON.parse(storedJobs)
        : [];

      return Array.isArray(parsedJobs) ? parsedJobs : [];

    } catch {
      return [];
    }
  });

  const [showSaved, setShowSaved] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);

  // Store saved jobs in LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        "savedJobs",
        JSON.stringify(savedJobs)
      );
    } catch (error) {
      console.error("Unable to save jobs:", error);
    }
  }, [savedJobs]);

  // Save or unsave a job
  function toggleSave(id) {
    setSavedJobs(prev => {
      if (prev.includes(id)) {
        return prev.filter(jobId => jobId !== id);
      } else {
        return [...prev, id];
      }
    });
  }

  // Reset search and filters
  function resetFilters() {
    setSearch("");
    setShowSaved(false);
  }

  // Filter saved jobs
  const displayedJobs = showSaved
    ? jobs.filter(job => savedJobs.includes(job.id))
    : jobs;

  // Filter jobs based on search
  const filteredJobs = displayedJobs.filter(job =>
    job.company.toLowerCase().includes(search.toLowerCase()) ||
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard">

      <DashboardHeader savedCount={savedJobs.length} />

      <div className="dashboard-controls">

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <FilterButtons
          showSaved={showSaved}
          setShowSaved={setShowSaved}
        />

      </div>

      <p className="results-count">
        Showing {filteredJobs.length}{" "}
        {filteredJobs.length === 1 ? "job" : "jobs"}
      </p>

      <div className="parent">

        {filteredJobs.length === 0 && (
          <EmptyState
            search={search}
            showSaved={showSaved}
            onReset={resetFilters}
          />
        )}

        {filteredJobs.map(job => (
          <JobCard
            key={job.id}
            {...job}
            saved={savedJobs.includes(job.id)}
            onSave={() => toggleSave(job.id)}
            onApply={() => setSelectedJob(job)}
          />
        ))}

      </div>

      {selectedJob !== null && (
        <JobModal
          job={selectedJob}
          onClose={() => setSelectedJob(null)}
        />
      )}

    </div>
  );
}

export default App;
