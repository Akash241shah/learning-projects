function DashboardHeader({ savedCount }) {
  return (
    <div className="dashboard-header">

      <div>
        <h1>Job Dashboard</h1>
        <p>Find your next opportunity</p>
      </div>

      <div className="saved-counter">
        Saved Jobs: {savedCount}
      </div>

    </div>
  );
}

export default DashboardHeader;