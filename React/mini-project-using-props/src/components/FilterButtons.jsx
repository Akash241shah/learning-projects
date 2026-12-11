
function FilterButtons({ showSaved, setShowSaved }) {
  return (
    <div className="filter-buttons">

      <button
        className={!showSaved ? "active" : ""}
        aria-pressed={!showSaved}
        onClick={() => setShowSaved(false)}
      >
        All Jobs
      </button>

      <button
        className={showSaved ? "active" : ""}
        aria-pressed={showSaved}
        onClick={() => setShowSaved(true)}
      >
        Saved Jobs
      </button>

    </div>
  );
}

export default FilterButtons;
