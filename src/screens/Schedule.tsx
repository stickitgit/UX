import Button from "../components/Button";
import type { ScheduleEntry, Screen, StudyPlan } from "../types";

export default function Schedule({
  navigate,
  plan,
}: {
  navigate: (screen: Screen) => void;
  plan: StudyPlan;
}) {
  const entries: ScheduleEntry[] = [
    {
      day: plan.mathGroupChanged ? "Štvrtok" : "Pondelok",
      time: plan.mathGroupChanged ? "09:00 – 10:30" : "10:00 – 11:30",
      subject: "Matematika III",
      group: plan.mathGroupChanged ? "Skupina C" : "Skupina A",
    },
    ...(plan.osEnrolled
      ? [
          {
            day: "Pondelok",
            time: "10:00 – 11:30",
            subject: "Operačné systémy",
            group: "Skupina A",
          },
        ]
      : []),
    ...(plan.uxEnrolled
      ? [
          {
            day: "Utorok",
            time: "14:00 – 15:30",
            subject: "Používateľské rozhrania a UX",
            group: "Skupina B",
            room: "B-205",
          },
        ]
      : []),
    {
      day: "Streda",
      time: "13:00 – 14:30",
      subject: "Programovanie",
      group: "Skupina A",
    },
  ].sort((first, second) => {
    const weekdayOrder = ["Pondelok", "Utorok", "Streda", "Štvrtok"];
    return weekdayOrder.indexOf(first.day) - weekdayOrder.indexOf(second.day);
  });

  return (
    <article className="card schedule-card">
      {entries.map((entry) => (
        <section className="schedule-day" key={entry.day}>
          <h2>{entry.day}</h2>
          <div className="schedule-entry">
            <strong>{entry.time}</strong>
            <span>
              {entry.subject} <span aria-hidden="true">•</span> {entry.group}
              {entry.room && (
                <>
                  {" "}
                  <span aria-hidden="true">•</span> {entry.room}
                </>
              )}
            </span>
          </div>
        </section>
      ))}
      <Button onClick={() => navigate("subjects")} secondary>
        Späť na predmety
      </Button>
    </article>
  );
}
