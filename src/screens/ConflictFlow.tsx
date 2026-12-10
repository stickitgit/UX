import { useState, type FormEvent, type ReactNode } from "react";
import Button from "../components/Button";
import type { Screen, StudyPlan } from "../types";

type ConflictScreen =
  | "os-groups"
  | "os-confirmation"
  | "os-success"
  | "solutions"
  | "alternatives"
  | "contact";

export default function ConflictFlow({
  screen,
  navigate,
  plan,
  onEnroll,
  onChangeMathGroup,
}: {
  screen: ConflictScreen;
  navigate: (screen: Screen) => void;
  plan: StudyPlan;
  onEnroll: () => void;
  onChangeMathGroup: () => void;
}) {
  const content: Record<ConflictScreen, ReactNode> = {
    "os-groups": <OsGroups navigate={navigate} plan={plan} />,
    "os-confirmation": <OsConfirmation enroll={onEnroll} navigate={navigate} />,
    "os-success": <Success navigate={navigate} />,
    solutions: <Solutions navigate={navigate} />,
    alternatives: <Alternatives navigate={navigate} onChangeGroup={onChangeMathGroup} />,
    contact: <Contact navigate={navigate} />,
  };

  return content[screen];
}

function OsGroups({ navigate, plan }: { navigate: (screen: Screen) => void; plan: StudyPlan }) {
  const canTakeGroupA = plan.mathGroupChanged;
  return (
    <>
      <Button onClick={() => navigate("subjects")} secondary>
        Späť na predmety
      </Button>
      {canTakeGroupA ? (
        <aside className="resolution-alert" role="status">
          <h2>Konflikt vyriešený</h2>
          <p>Matematika III je presunutá do skupiny C. Skupina A je teraz dostupná.</p>
        </aside>
      ) : (
        <aside className="collision-alert">
          <h2>Všetky skupiny majú kolíziu s vaším rozvrhom.</h2>
          <p>Pozrite si podrobnosti alebo možnosti riešenia.</p>
        </aside>
      )}
      <article className="card group-card">
        <h2>
          Skupina A <span aria-hidden="true">•</span> Pondelok 10:00 – 11:30
        </h2>
        <p className={canTakeGroupA ? "status status-success" : "status status-error"}>
          {canTakeGroupA ? "Bez kolízie s rozvrhom" : "Kolízia: Matematika III"}
        </p>
        {canTakeGroupA ? (
          <Button onClick={() => navigate(plan.osEnrolled ? "os-success" : "os-confirmation")}>
            {plan.osEnrolled ? "Zobraziť zápis" : "Vybrať skupinu"}
          </Button>
        ) : (
          <Button onClick={() => navigate("solutions")}>Zobraziť možnosti</Button>
        )}
      </article>
      <article className="card group-card">
        <h2>
          Skupina B <span aria-hidden="true">•</span> Streda 13:00 – 14:30
        </h2>
        <p className="status status-error">Kolízia: Programovanie</p>
      </article>
    </>
  );
}

function OsConfirmation({
  navigate,
  enroll,
}: {
  navigate: (screen: Screen) => void;
  enroll: () => void;
}) {
  return (
    <article className="card detail-card">
      <h2>Operačné systémy</h2>
      <p>
        Skupina A <span aria-hidden="true">•</span> Pondelok 10:00 – 11:30
      </p>
      <p className="status status-success">Bez kolízie po zmene skupiny Matematika III</p>
      <div className="button-row">
        <Button onClick={enroll}>Zapísať skupinu</Button>
        <Button onClick={() => navigate("os-groups")} secondary>
          Späť
        </Button>
      </div>
    </article>
  );
}

function Success({ navigate }: { navigate: (screen: Screen) => void }) {
  return (
    <article aria-live="polite" className="card detail-card">
      <h2 className="success-heading">
        <span aria-hidden="true">✓</span> Zápis bol úspešný
      </h2>
      <p>
        Operačné systémy <span aria-hidden="true">•</span> Skupina A
      </p>
      <p>Pondelok 10:00 – 11:30</p>
      <Button onClick={() => navigate("schedule")}>Zobraziť rozvrh</Button>
    </article>
  );
}

function Solutions({ navigate }: { navigate: (screen: Screen) => void }) {
  return (
    <>
      <article className="card solution-card">
        <h2>Kolízia s predmetom Matematika III</h2>
        <p>Obe výučby prebiehajú v pondelok od 10:00 do 11:30.</p>
        <p>Ak zmeníte skupinu Matematika III, skupina A z Operačných systémov bude dostupná.</p>
        <div className="button-row">
          <Button onClick={() => navigate("alternatives")}>Zobraziť alternatívne skupiny</Button>
          <Button onClick={() => navigate("contact")} secondary>
            Kontaktovať študijné oddelenie
          </Button>
        </div>
      </article>
      <Button onClick={() => navigate("os-groups")} secondary>
        Späť na skupiny
      </Button>
    </>
  );
}

function Alternatives({
  navigate,
  onChangeGroup,
}: {
  navigate: (screen: Screen) => void;
  onChangeGroup: () => void;
}) {
  return (
    <article className="card detail-card">
      <h2>
        Matematika III <span aria-hidden="true">•</span> Skupina C
      </h2>
      <p>Štvrtok 09:00 – 10:30</p>
      <p className="status status-success">Bez kolízie s aktuálnym rozvrhom</p>
      <div className="button-row">
        <Button onClick={onChangeGroup}>Zmeniť na skupinu C</Button>
        <Button onClick={() => navigate("solutions")} secondary>
          Späť na možnosti
        </Button>
      </div>
    </article>
  );
}

function Contact({ navigate }: { navigate: (screen: Screen) => void }) {
  const [reason, setReason] = useState("");
  const [draft, setDraft] = useState("");

  const prepareRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setDraft(
      `Dobrý deň,\n\nprosím o pomoc s kolíziou pri zápise predmetu Operačné systémy. Skupina A sa prekrýva s predmetom Matematika III (pondelok 10:00 – 11:30).\n\nDôvod: ${reason.trim()}\n\nĎakujem.`,
    );
  };

  return (
    <>
      <article className="card detail-card contact-card">
        <h2>Pripraviť žiadosť o pomoc</h2>
        <p>Uveďte dôvod žiadosti. Predmet, skupina a čas kolízie sa doplnia automaticky.</p>
        <form className="contact-form" onSubmit={prepareRequest}>
          <label htmlFor="contact-reason">Dôvod žiadosti</label>
          <textarea
            id="contact-reason"
            onChange={(event) => setReason(event.target.value)}
            placeholder="Opíšte, s čím potrebujete pomôcť"
            required
            rows={4}
            value={reason}
          />
          <Button type="submit">Pripraviť text žiadosti</Button>
        </form>
        {draft && (
          <section aria-live="polite" className="request-draft">
            <h3>Text na odoslanie</h3>
            <p>
              Žiadosť je pripravená, ale tento prototyp ju neodosiela. Skopírujte text a pošlite ho
              študijnému oddeleniu.
            </p>
            <pre>{draft}</pre>
          </section>
        )}
      </article>
      <Button onClick={() => navigate("solutions")} secondary>
        Späť na možnosti
      </Button>
    </>
  );
}
