import { useState } from "react";
import Button from "./Button";
import type { Screen } from "../types";

export default function Header({ navigate }: { navigate: (screen: Screen) => void }) {
  const [languageOpen, setLanguageOpen] = useState(false);

  const goTo = (screen: Screen) => {
    setLanguageOpen(false);
    navigate(screen);
  };

  return (
    <header className="site-header">
      <button className="brand" onClick={() => goTo("subjects")} type="button">
        ŠTUDENTSKÝ PORTÁL
      </button>
      <nav aria-label="Hlavná navigácia" className="main-nav">
        <button onClick={() => goTo("subjects")} type="button">
          Zápis predmetov
        </button>
        <button onClick={() => goTo("schedule")} type="button">
          Môj rozvrh
        </button>
      </nav>
      <div className="header-actions">
        <button
          aria-expanded={languageOpen}
          aria-haspopup="dialog"
          className="button button-secondary language-trigger"
          onClick={() => setLanguageOpen(!languageOpen)}
          type="button"
        >
          Jazyk: SK
        </button>
        <strong>Študent</strong>
      </div>
      {languageOpen && (
        <section aria-label="Výber jazyka" className="language-panel" role="dialog">
          <h2>Jazyk rozhrania</h2>
          <p>Slovenčina — aktívna</p>
          <p>English — pripravuje sa</p>
          <Button onClick={() => setLanguageOpen(false)} secondary>
            Zavrieť
          </Button>
        </section>
      )}
    </header>
  );
}
