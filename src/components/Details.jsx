import Query from "../components/query";
import "../style/Details.css"
const querys = [
  { query: "FAQ" },
  { query: "Help Centre" },
  { query: "Account" },
  { query: "Media Centre" },
  { query: "Investor Relations" },
  { query: "Jobs" },
  { query: "Ways to Watch" },
  { query: "Terms of Use" },
  { query: "Privacy" },
  { query: "Cookie Preferences" },
  { query: "Corporate Information" },
  { query: "Contact Us" },
  { query: "Speed Test Us" },
  { query: "Legal Notices" },
  { query: "Only on Netflix" },
];

function Details() {
  return (
    <div className="detail">
      <h7 className="detail-note">
        Ready to watch? Enter your email to create or restart your membership.
      </h7>
      <div className="email">
        <input
          type="email"
          placeholder="Email address"
          className="email-input"
        />
        <button className="email-btn">Get Started</button>
      </div>
      <div className="about">
        <div className="about-header">
          <h7 className="header-about">Questions? Call </h7>
          <a href="#">000-800-919-1743</a>
        </div>
        <div className="about-body">
          {querys.map((text, index) => (
            <Query key={index} query={text.query} />
          ))}
        </div>
        <div className="about-footer">
          <select className="about-lang">
            <option>English</option>
            <option>Hindi</option>
            <option>French</option>
            <option>Bengali</option>
            <option>Malayalam</option>
          </select>
          <p>Netflix India</p>
        </div>
      </div>
    </div>
  );
}

export default Details;
