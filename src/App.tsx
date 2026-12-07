import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

type Screen =
  | "subjects"
  | "ux-groups"
  | "confirmation"
  | "success"
  | "schedule"
  | "os-groups"
  | "os-confirmation"
  | "os-success"
  | "solutions"
  | "alternatives"
  | "contact";

type StudyPlan = {
  uxEnrolled: boolean;
  osEnrolled: boolean;
  mathGroupChanged: boolean;
};

type ScheduleEntry = {
  day: string;
  time: string;
  subject: string;
  group: string;
  room?: string;
};

const studyPlanKey = "student-portal-study-plan";
const emptyStudyPlan: StudyPlan = {
  uxEnrolled: false,
  osEnrolled: false,
  mathGroupChanged: false,
};

function readStudyPlan(): StudyPlan {
  try {
    const saved = window.localStorage.getItem(studyPlanKey);
    if (!saved) return emptyStudyPlan;

    const parsed: unknown = JSON.parse(saved);
    if (typeof parsed !== "object" || parsed === null) return emptyStudyPlan;

    const plan = parsed as Partial<StudyPlan>;
    return {
      uxEnrolled: plan.uxEnrolled === true,
      osEnrolled: plan.osEnrolled === true,
      mathGroupChanged: plan.mathGroupChanged === true,
    };
  } catch {
    return emptyStudyPlan;
  }
}

function Button({
  children,
  onClick,
  secondary = false,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  secondary?: boolean;
  type?: "button" | "submit";
}) {
  return (
    <button className={secondary ? "button button-secondary" : "button"} onClick={onClick} type={type}>
      {children}
    </button>
  );
}

function Header({
  navigate,
  languageOpen,
  setLanguageOpen,
}: {
  navigate: (screen: Screen) => void;
  languageOpen: boolean;
  setLanguageOpen: (open: boolean) => void;
}) {
  return (
    <header className="site-header">
      <button className="brand" onClick={() => navigate("subjects")} type="button">
        ŠTUDENTSKÝ PORTÁL
      </button>
      <nav aria-label="Hlavná navigácia" className="main-nav">
        <button onClick={() => navigate("subjects")} type="button">
          Zápis predmetov
        </button>
        <button onClick={() => navigate("schedule")} type="button">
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

function Page({
  title,
  subtitle,
  children,
  headingRef,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}) {
  return (
    <main className="page">
      <p className="eyebrow">ZÁPIS PREDMETOV</p>
      <h1 ref={headingRef} tabIndex={-1}>
        {title}
      </h1>
      <p className="subtitle">{subtitle}</p>
      <div className="page-content">{children}</div>
    </main>
  );
}

function SubjectCard({
  name,
  selectedText,
  onClick,
}: {
  name: string;
  selectedText?: string;
  onClick: () => void;
}) {
  return (
    <article className="card subject-card">
      <h2>{name}</h2>
      <p className="muted">
        Povinný predmet <span aria-hidden="true">•</span> {selectedText ?? "Skupina zatiaľ nevybraná"}
      </p>
      <Button onClick={onClick}>Zobraziť skupiny</Button>
    </article>
  );
}

function Subjects({ navigate, plan }: { navigate: (screen: Screen) => void; plan: StudyPlan }) {
  return (
    <>
      <SubjectCard
        name="Používateľské rozhrania a UX"
        onClick={() => navigate("ux-groups")}
        selectedText={plan.uxEnrolled ? "Skupina B zapísaná" : undefined}
      />
      <SubjectCard
        name="Operačné systémy"
        onClick={() => navigate("os-groups")}
        selectedText={plan.osEnrolled ? "Skupina A zapísaná" : undefined}
      />
    </>
  );
}

function UxGroups({ navigate, enrolled }: { navigate: (screen: Screen) => void; enrolled: boolean }) {
  return (
    <>
      <Button onClick={() => navigate("subjects")} secondary>
        Späť na predmety
      </Button>
      <article className="card group-card">
        <h2>Skupina A</h2>
        <p>Pondelok 10:00 – 11:30 <span aria-hidden="true">•</span> Miestnosť B-204</p>
        <p className="status status-error">Kolízia s predmetom Matematika III</p>
      </article>
      <article className="card group-card group-card-action">
        <div>
          <h2>Skupina B</h2>
          <p>Utorok 14:00 – 15:30 <span aria-hidden="true">•</span> Miestnosť B-205</p>
          <p className="status status-success">Bez kolízie s rozvrhom</p>
        </div>
        <Button onClick={() => navigate(enrolled ? "success" : "confirmation")}>
          {enrolled ? "Zobraziť zápis" : "Vybrať skupinu"}
        </Button>
      </article>
    </>
  );
}

function Confirmation({ navigate, enroll }: { navigate: (screen: Screen) => void; enroll: () => void }) {
  return (
    <article className="card detail-card">
      <h2>Používateľské rozhrania a UX</h2>
      <p>Skupina B <span aria-hidden="true">•</span> Utorok 14:00 – 15:30 <span aria-hidden="true">•</span> B-205</p>
      <p className="status status-success">Bez kolízie s vaším rozvrhom</p>
      <div className="button-row">
        <Button onClick={enroll}>Zapísať skupinu</Button>
        <Button onClick={() => navigate("ux-groups")} secondary>
          Späť
        </Button>
      </div>
    </article>
  );
}

function Success({ navigate, subject = "ux" }: { navigate: (screen: Screen) => void; subject?: "ux" | "os" }) {
  const isOs = subject === "os";
  return (
    <article aria-live="polite" className="card detail-card">
      <h2 className="success-heading"><span aria-hidden="true">✓</span> Zápis bol úspešný</h2>
      <p>{isOs ? "Operačné systémy" : "Používateľské rozhrania a UX"} <span aria-hidden="true">•</span> Skupina {isOs ? "A" : "B"}</p>
      <p>{isOs ? "Pondelok 10:00 – 11:30" : "Utorok 14:00 – 15:30"}{!isOs && <> <span aria-hidden="true">•</span> Miestnosť B-205</>}</p>
      <Button onClick={() => navigate("schedule")}>Zobraziť rozvrh</Button>
    </article>
  );
}

function Schedule({ navigate, plan }: { navigate: (screen: Screen) => void; plan: StudyPlan }) {
  const entries: Array<ScheduleEntry | false> = [
    {
      day: plan.mathGroupChanged ? "Štvrtok" : "Pondelok",
      time: plan.mathGroupChanged ? "09:00 – 10:30" : "10:00 – 11:30",
      subject: "Matematika III",
      group: plan.mathGroupChanged ? "Skupina C" : "Skupina A",
    },
    plan.osEnrolled && {
      day: "Pondelok",
      time: "10:00 – 11:30",
      subject: "Operačné systémy",
      group: "Skupina A",
    },
    plan.uxEnrolled && {
      day: "Utorok",
      time: "14:00 – 15:30",
      subject: "Používateľské rozhrania a UX",
      group: "Skupina B",
      room: "B-205",
    },
    {
      day: "Streda",
      time: "13:00 – 14:30",
      subject: "Programovanie",
      group: "Skupina A",
    },
  ].filter((entry): entry is ScheduleEntry => entry !== false).sort((first, second) => {
    const weekdayOrder = ["Pondelok", "Utorok", "Streda", "Štvrtok"];
    return weekdayOrder.indexOf(first.day) - weekdayOrder.indexOf(second.day);
  });

  return (
    <article className="card schedule-card">
      {entries.length ? (
        entries.map((entry) => (
          <section className="schedule-day" key={entry.day}>
            <h2>{entry.day}</h2>
            <div className="schedule-entry">
              <strong>{entry.time}</strong>
              <span>
                {entry.subject} <span aria-hidden="true">•</span> {entry.group}
                {entry.room && <> <span aria-hidden="true">•</span> {entry.room}</>}
              </span>
            </div>
          </section>
        ))
      ) : (
        <>
          <h2>Rozvrh je zatiaľ prázdny</h2>
          <p className="muted">Zapísané predmety sa zobrazia na tomto mieste.</p>
        </>
      )}
      <Button onClick={() => navigate("subjects")} secondary>
        Späť na predmety
      </Button>
    </article>
  );
}

function OsGroups({
  navigate,
  plan,
}: {
  navigate: (screen: Screen) => void;
  plan: StudyPlan;
}) {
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
        <h2>Skupina A <span aria-hidden="true">•</span> Pondelok 10:00 – 11:30</h2>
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
        <h2>Skupina B <span aria-hidden="true">•</span> Streda 13:00 – 14:30</h2>
        <p className="status status-error">Kolízia: Programovanie</p>
      </article>
    </>
  );
}

function OsConfirmation({ navigate, enroll }: { navigate: (screen: Screen) => void; enroll: () => void }) {
  return (
    <article className="card detail-card">
      <h2>Operačné systémy</h2>
      <p>Skupina A <span aria-hidden="true">•</span> Pondelok 10:00 – 11:30</p>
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
      <h2>Matematika III <span aria-hidden="true">•</span> Skupina C</h2>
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
            <p>Žiadosť je pripravená, ale tento prototyp ju neodosiela. Skopírujte text a pošlite ho študijnému oddeleniu.</p>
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

const pageCopy: Record<Screen, [string, string]> = {
  subjects: ["Výber skupín", "Vyberte predmet a zobrazte dostupné skupiny."],
  "ux-groups": ["Používateľské rozhrania a UX", "Vyberte skupinu, ktorá vyhovuje vášmu rozvrhu."],
  confirmation: ["Potvrdenie výberu", "Skontrolujte údaje pred zápisom."],
  success: ["Skupina je zapísaná", "Zápis bol úspešne dokončený."],
  schedule: ["Môj rozvrh", "Prehľad zapísaných predmetov."],
  "os-groups": ["Operačné systémy", "Skontrolujte dostupné skupiny a ich kolízie."],
  "os-confirmation": ["Potvrdenie výberu", "Skontrolujte údaje pred zápisom."],
  "os-success": ["Skupina je zapísaná", "Zápis bol úspešne dokončený."],
  solutions: ["Možnosti riešenia kolízie", "Skupina A • Pondelok 10:00 – 11:30"],
  alternatives: ["Alternatívne skupiny", "Matematika III • Možnosť zmeny skupiny"],
  contact: ["Kontaktovať študijné oddelenie", "Skupina A • Pondelok 10:00 – 11:30"],
};

export default function App() {
  const [screen, setScreen] = useState<Screen>("subjects");
  const [plan, setPlan] = useState<StudyPlan>(readStudyPlan);
  const [languageOpen, setLanguageOpen] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const navigate = (next: Screen) => {
    setLanguageOpen(false);
    setScreen(next);
  };

  useEffect(() => {
    headingRef.current?.focus();
  }, [screen]);

  useEffect(() => {
    try {
      window.localStorage.setItem(studyPlanKey, JSON.stringify(plan));
    } catch {
      // The flow still works for the current session when storage is unavailable.
    }
  }, [plan]);

  const content: Record<Screen, ReactNode> = {
    subjects: <Subjects navigate={navigate} plan={plan} />,
    "ux-groups": <UxGroups enrolled={plan.uxEnrolled} navigate={navigate} />,
    confirmation: (
      <Confirmation
        enroll={() => {
          setPlan((current) => ({ ...current, uxEnrolled: true }));
          navigate("success");
        }}
        navigate={navigate}
      />
    ),
    success: <Success navigate={navigate} />,
    schedule: <Schedule navigate={navigate} plan={plan} />,
    "os-groups": <OsGroups navigate={navigate} plan={plan} />,
    "os-confirmation": (
      <OsConfirmation
        enroll={() => {
          setPlan((current) => ({ ...current, osEnrolled: true }));
          navigate("os-success");
        }}
        navigate={navigate}
      />
    ),
    "os-success": <Success navigate={navigate} subject="os" />,
    solutions: <Solutions navigate={navigate} />,
    alternatives: (
      <Alternatives
        navigate={navigate}
        onChangeGroup={() => {
          setPlan((current) => ({ ...current, mathGroupChanged: true }));
          navigate("os-groups");
        }}
      />
    ),
    contact: <Contact navigate={navigate} />,
  };

  return (
    <div className="app-shell">
      <Header languageOpen={languageOpen} navigate={navigate} setLanguageOpen={setLanguageOpen} />
      <Page headingRef={headingRef} subtitle={pageCopy[screen][1]} title={pageCopy[screen][0]}>
        {content[screen]}
      </Page>
    </div>
  );
}
