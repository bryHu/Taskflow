import { FaClipboardList } from "react-icons/fa";

function Header() {
  return (
    <header className="text-center mb-5">
      <div className="logo-circle">
        <FaClipboardList size={40} />
      </div>

      <h1 className="fw-bold display-4 mt-3">
        TaskFlow
      </h1>

      <p className="text-secondary fs-5">
        Organiza tus actividades de manera eficiente 🚀
      </p>
    </header>
  );
}

export default Header;