import "../styles/ChristmasTheme.css";

function ChristmasTheme() {
  return (
    <>
      <div className="xmas-container">
        <div className="xmas-message">
          <div className="xmas-star" aria-hidden="true"></div>
          <h1>Happy holidays!</h1>
          <div className="xmas-star" aria-hidden="true"></div>
        </div>
        <div className="xmas-hat" aria-hidden="true">
          <div className="xmas-ball"></div>
          <div className="xmas-circle"></div>
          <div className="xmas-body"></div>
          <div className="xmas-base">Pendejo-ho-ho</div>
        </div>
      </div>
      <div className="xmas-snow xmas-snow--far" aria-hidden="true"></div>
      <div className="xmas-snow xmas-snow--near" aria-hidden="true"></div>
    </>
  );
}

export default ChristmasTheme;
