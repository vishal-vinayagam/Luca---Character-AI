import "./Menu.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Menu() {
  const [open, setOpen] = useState(false);
  const nav = useNavigate();

  return (
    <div className="menu">
      <button className="arrow" onClick={() => setOpen(!open)}>&gt;</button>

      {open && (
        <div className="menu-box">
          <button onClick={() => nav("/")}>Home</button>
          <button onClick={() => nav("/chat")}>Chat</button>
          <button onClick={() => nav("/character")}>Character</button>
        </div>
      )}
    </div>
  );
}
