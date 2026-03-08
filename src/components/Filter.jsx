export default function Filter({ setFilter }) {
  return (
    <div style={{ margin: "15px 0" }}>
      <button className="filter-btn" onClick={() => setFilter("all")}>
        All
      </button>
      <button className="filter-btn" onClick={() => setFilter("active")}>
        Active
      </button>
      <button className="filter-btn" onClick={() => setFilter("completed")}>
        Completed
      </button>
    </div>
  );
}