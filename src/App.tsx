import { useEffect, useRef, useState, type ReactNode } from "react";
import Header from "./components/Header";
import Page from "./components/Page";
import ConflictFlow from "./screens/ConflictFlow";
import EnrollmentFlow from "./screens/EnrollmentFlow";
import Schedule from "./screens/Schedule";
import { readStudyPlan, saveStudyPlan } from "./studyPlanStorage";
import type { Screen, StudyPlan } from "./types";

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
  const headingRef = useRef<HTMLHeadingElement>(null);

  const navigate = (next: Screen) => setScreen(next);

  useEffect(() => {
    headingRef.current?.focus();
  }, [screen]);

  useEffect(() => {
    saveStudyPlan(plan);
  }, [plan]);

  const enrollUx = () => {
    setPlan((current) => ({ ...current, uxEnrolled: true }));
    navigate("success");
  };

  const enrollOs = () => {
    setPlan((current) => ({ ...current, osEnrolled: true }));
    navigate("os-success");
  };

  const changeMathGroup = () => {
    setPlan((current) => ({ ...current, mathGroupChanged: true }));
    navigate("os-groups");
  };

  const content: Record<Screen, ReactNode> = {
    subjects: (
      <EnrollmentFlow screen="subjects" navigate={navigate} plan={plan} onEnroll={enrollUx} />
    ),
    "ux-groups": (
      <EnrollmentFlow screen="ux-groups" navigate={navigate} plan={plan} onEnroll={enrollUx} />
    ),
    confirmation: (
      <EnrollmentFlow screen="confirmation" navigate={navigate} plan={plan} onEnroll={enrollUx} />
    ),
    success: (
      <EnrollmentFlow screen="success" navigate={navigate} plan={plan} onEnroll={enrollUx} />
    ),
    schedule: <Schedule navigate={navigate} plan={plan} />,
    "os-groups": (
      <ConflictFlow
        screen="os-groups"
        navigate={navigate}
        plan={plan}
        onEnroll={enrollOs}
        onChangeMathGroup={changeMathGroup}
      />
    ),
    "os-confirmation": (
      <ConflictFlow
        screen="os-confirmation"
        navigate={navigate}
        plan={plan}
        onEnroll={enrollOs}
        onChangeMathGroup={changeMathGroup}
      />
    ),
    "os-success": (
      <ConflictFlow
        screen="os-success"
        navigate={navigate}
        plan={plan}
        onEnroll={enrollOs}
        onChangeMathGroup={changeMathGroup}
      />
    ),
    solutions: (
      <ConflictFlow
        screen="solutions"
        navigate={navigate}
        plan={plan}
        onEnroll={enrollOs}
        onChangeMathGroup={changeMathGroup}
      />
    ),
    alternatives: (
      <ConflictFlow
        screen="alternatives"
        navigate={navigate}
        plan={plan}
        onEnroll={enrollOs}
        onChangeMathGroup={changeMathGroup}
      />
    ),
    contact: (
      <ConflictFlow
        screen="contact"
        navigate={navigate}
        plan={plan}
        onEnroll={enrollOs}
        onChangeMathGroup={changeMathGroup}
      />
    ),
  };

  return (
    <div className="app-shell">
      <Header navigate={navigate} />
      <Page headingRef={headingRef} subtitle={pageCopy[screen][1]} title={pageCopy[screen][0]}>
        {content[screen]}
      </Page>
    </div>
  );
}
