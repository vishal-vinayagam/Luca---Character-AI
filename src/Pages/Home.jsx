import { useState } from "react";
import Header from "../components/Header/Header";
import Character from "../components/Character/Character";
import HistoryPanel from "../components/HistoryPanel/HistoryPanel";

export default function Home() {
  const [historyOpen, setHistoryOpen] = useState(false);

  return (
    <>
      <Header />
      <Character />
      <button
        style={{
          position: "absolute",
          bottom: 20,
          right: 20,
        }}
        onClick={() => setHistoryOpen(!historyOpen)}
      >
        History
      </button>
      <HistoryPanel open={historyOpen} />
    </>
  );
}
