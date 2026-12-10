import type { ReactNode } from "react";
import Button from "../components/Button";
import type { Screen, StudyPlan } from "../types";

type EnrollmentScreen = "subjects" | "ux-groups" | "confirmation" | "success";

export default function EnrollmentFlow({
  screen,
  navigate,
  plan,
  onEnroll,
}: {
  screen: EnrollmentScreen;
  navigate: (screen: Screen) => void;
  plan: StudyPlan;
  onEnroll: () => void;
}) {
  const content: Record<EnrollmentScreen, ReactNode> = {
    subjects: <Subjects navigate={navigate} plan={plan} />,
    "ux-groups": <UxGroups enrolled={plan.uxEnrolled} navigate={navigate} />,
    confirmation: <Confirmation enroll={onEnroll} navigate={navigate} />,
    success: <Success navigate={navigate} />,
  };

  return content[screen];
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
        Povinný predmet <span aria-hidden="true">•</span>{" "}
        {selectedText ?? "Skupina zatiaľ nevybraná"}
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

function UxGroups({
  navigate,
  enrolled,
}: {
  navigate: (screen: Screen) => void;
  enrolled: boolean;
}) {
  return (
    <>
      <Button onClick={() => navigate("subjects")} secondary>
        Späť na predmety
      </Button>
      <article className="card group-card">
        <h2>Skupina A</h2>
        <p>
          Pondelok 10:00 – 11:30 <span aria-hidden="true">•</span> Miestnosť B-204
        </p>
        <p className="status status-error">Kolízia s predmetom Matematika III</p>
      </article>
      <article className="card group-card group-card-action">
        <div>
          <h2>Skupina B</h2>
          <p>
            Utorok 14:00 – 15:30 <span aria-hidden="true">•</span> Miestnosť B-205
          </p>
          <p className="status status-success">Bez kolízie s rozvrhom</p>
        </div>
        <Button onClick={() => navigate(enrolled ? "success" : "confirmation")}>
          {enrolled ? "Zobraziť zápis" : "Vybrať skupinu"}
        </Button>
      </article>
    </>
  );
}

function Confirmation({
  navigate,
  enroll,
}: {
  navigate: (screen: Screen) => void;
  enroll: () => void;
}) {
  return (
    <article className="card detail-card">
      <h2>Používateľské rozhrania a UX</h2>
      <p>
        Skupina B <span aria-hidden="true">•</span> Utorok 14:00 – 15:30{" "}
        <span aria-hidden="true">•</span> B-205
      </p>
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

function Success({ navigate }: { navigate: (screen: Screen) => void }) {
  return (
    <article aria-live="polite" className="card detail-card">
      <h2 className="success-heading">
        <span aria-hidden="true">✓</span> Zápis bol úspešný
      </h2>
      <p>
        Používateľské rozhrania a UX <span aria-hidden="true">•</span> Skupina B
      </p>
      <p>
        Utorok 14:00 – 15:30 <span aria-hidden="true">•</span> Miestnosť B-205
      </p>
      <Button onClick={() => navigate("schedule")}>Zobraziť rozvrh</Button>
    </article>
  );
}
