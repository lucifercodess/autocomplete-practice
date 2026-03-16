export default function Search({ data, input, setInput }) {
  return (
    <div className="main-container">
      <input
        className="search-input"
        type="text"
        placeholder="search recipes"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      {input && (
        <div className="show-container">
          {data.map((r) => (
            <div key={r.id} className="recipe-name">
              {r.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
