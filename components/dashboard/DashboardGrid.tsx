// Glavni layout:

// PON | UTO | SRE | ČET | PET

// ✔ deli dane
// ✔ filtrira poslove po datumu
// ✔ renderuje kolone

import DayColumn from "./DayColumn";

export default function DashboardGrid({
  days,
  jobs,
  isMobile,
  activeDayIndex,
  setSelectedJob,
  setEditMode,
  formatDate
}: any) {

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : "repeat(5,1fr)",
      gap: "20px"
    }}>
      {(isMobile ? [days[activeDayIndex]] : days).map((day: any) => {

        const filteredJobs = jobs.filter((job: any) => {
          const jobDate = new Date(job.date + "T00:00:00");

          return (
            jobDate.getFullYear() === day.date.getFullYear() &&
            jobDate.getMonth() === day.date.getMonth() &&
            jobDate.getDate() === day.date.getDate()
          );
        });

        return (
          <DayColumn
            key={day.name}
            day={day}
            jobs={filteredJobs}
            formatDate={formatDate}
            onSelectJob={(job: any) => {
              setSelectedJob(job);
              setEditMode(false);
            }}
          />
        );
      })}
    </div>
  );
}