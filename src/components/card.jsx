import "../style/card.css";

function Card({ head, content }) {
  return (
    <div className="text-card">
      <h3 className="head">{head}</h3>
      <p className="content">{content}</p>
    </div>
  );
}

export default Card;
