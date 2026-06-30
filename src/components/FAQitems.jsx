import "../style/FAQitem.css";

function FAQItem({ question }) {
  return (
    <div className="faq-item">
      <span className="faq-question">{question}</span>

      <span className="faq-icon">+</span>
    </div>
  );
}

export default FAQItem;
