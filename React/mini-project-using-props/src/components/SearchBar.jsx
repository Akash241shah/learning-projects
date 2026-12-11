import { Search, X } from "lucide-react";

function SearchBar({ search, setSearch }) {
    return (
        <div className="search-container">

            <Search size={20} />

            <input
                className="search-input"
                id="job-search"
                name="jobSearch"
                aria-label="Search jobs"
                type="text"
                placeholder="Search jobs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {search !== "" && (
                <button
                    className="clear-btn"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                >
                    <X size={20} />
                </button>
            )}

        </div>
    );
}

export default SearchBar;