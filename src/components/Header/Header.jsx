import "./Header.css";
import Menu from "../Menu/Menu";

export default function Header() {
  return (
    <header className="header">
      <div className="logo-area">
        <img src="/logo.svg" className="logo" />
        <Menu />
      </div>
    </header>
  );
}
