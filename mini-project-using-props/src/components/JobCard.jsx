
import "./JobCard.css";
import { Bookmark } from "lucide-react";

const JobCard = ({
  company,
  logo,
  posted,
  title,
  type,
  level,
  salary,
  location,
  saved,
  onSave,
  onApply
}) => {

  return (
    <div className="card">

      <div className="top">

        <img
          className="logo"
          src={logo}
          alt={company}
        />

        <button
          className="save-btn"
          onClick={onSave}
          aria-pressed={saved}
        >
          {saved ? "Saved" : "Save"}

          <Bookmark
            size={16}
            strokeWidth={1.8}
            fill={saved ? "currentColor" : "none"}
          />

        </button>

      </div>

      <div className="middle">

        <h3>
          {company}
          <span>{posted}</span>
        </h3>

        <h2>{title}</h2>

        <div className="tags">
          <span>{type}</span>
          <span>{level}</span>
        </div>

      </div>

      <div className="bottom">

        <div>
          <h3>{salary}</h3>
          <p>{location}</p>
        </div>

        <button onClick={onApply}>
          Apply now
        </button>

      </div>

    </div>
  );
};

export default JobCard;
