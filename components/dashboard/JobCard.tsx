// jedan posao:

// Firma A
// Beograd

// ✔ najmanja komponenta
// ✔ reusable


type Job = {
  id: number;
  client: string;
};

export default function JobCard({ job, onClick }: any) {
  return (
    <div
      onClick={() => onClick(job)}
      style={{
        background: "#eee",
        padding: "6px",
        marginTop: "5px",
        borderRadius: "6px",
        cursor: "pointer"
      }}
    >
      {job.client}
    </div>
  );
}