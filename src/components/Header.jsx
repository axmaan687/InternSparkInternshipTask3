export default function Header({ darkMode, setDarkMode }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between" }}>
      <h1><b>To-do App</b></h1>
      <button
        className="theme-toggle"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀️" : "🌙"}
      </button>
    </div>
  );
}