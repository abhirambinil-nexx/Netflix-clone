import FAQItem from "./FAQitems.jsx";
import "../style/FAQ.css";

const questions = [
  {
    question: "What is Netflix?",
  },
  {
    question: "How much does Netflix cost?",
  },
  {
    question: "Where can I watch?",
  },
  {
    question: "How do I cancel?",
  },
  {
    question: "What can I watch on Netflix?",
  },
  {
    question: "Is Netflix good for kids?",
  },
];
function FAQ() {
  return (
    <section className="faq">
      <h2 className="faq-title">Frequently Asked Questions</h2>
      <div className="FAQ-questions">
        {questions.map((FAQs, index) => (
          <FAQItem key={index} question={FAQs.question} />
        ))}
      </div>
    </section>
  );
}

export default FAQ;
