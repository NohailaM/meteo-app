import { FiArrowLeft } from "react-icons/fi";
import "./header.css";

function Header() {
  return (
    <div className="header">
      <FiArrowLeft className="back-icon" />
      <h2>Weather</h2>
    </div>
  );
}

export default Header;