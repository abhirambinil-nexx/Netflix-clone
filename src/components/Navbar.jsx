import "../style/Navbar.css";

function Navbar() {
  return (
    <nav className="netflix-navbar">
      <h1 className="logo">NETFLIX</h1>

      <div className="nav-right">
        <select className="lang">
          <option>English</option>
          <option>Hindi</option>
          <option>French</option>
          <option>Bengali</option>
          <option>Malayalam</option>
        </select>

        <button className="signin-btn">Sign In</button>
      </div>
    </nav>
  );
}

export default Navbar;
