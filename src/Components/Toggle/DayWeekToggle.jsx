import "./DayWeekToggle.css";

function DayWeekToggle({ isWeek, setIsWeek }) {
  return (
    <div className="toggle-container">

      <span className={!isWeek ? "active" : ""}>
        DAY
      </span>

      <div
        className={`toggle ${isWeek ? "week-active" : ""}`}
        onClick={() => setIsWeek(!isWeek)}
      >
        <div className="circle"></div>
      </div>

      <span className={isWeek ? "active" : ""}>
        WEEK
      </span>

    </div>
  );
}

export default DayWeekToggle;