// jedan dan:

// Ponedeljak
// [ posao 1 ]
// [ posao 2 ]

// ✔ prima jobs
// ✔ prikazuje ih

import JobCard from "./JobCard";

export default function DayColumn({
  day,
  jobs,
  onSelectJob,
  formatDate
}: any) {

  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "10px",
      minHeight: "200px"
    }}>
      <h3>{day.name}</h3>
      <p style={{ fontSize: "12px", color: "#666" }}>
        {formatDate(day.date)}
      </p>

      {jobs.map((job: any) => (
        <JobCard
          key={job.id}
          job={job}
          onClick={onSelectJob}
        />
      ))}
    </div>
  );
}