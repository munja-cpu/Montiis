// lista svih poslova + search

"use client";

import { useEffect, useState } from "react";

type Job = {
  client: string;
  date: string;
  city: string;
  address: string;
  floor: string;
  contact: string;
  work: string;
  note: string;
  status: string;
};

export default function JobsPage() {

  const [jobs, setJobs] = useState<Job[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const savedJobs = localStorage.getItem("jobs");

    if (savedJobs) {
      setJobs(JSON.parse(savedJobs));
    }
  }, []);

  // FILTER (search)
  const filteredJobs = jobs.filter(job =>
    job.client.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "40px", maxWidth: "900px", margin: "0 auto" }}>

      {/* HEADER */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <h1>Svi poslovi</h1>

        <input
          placeholder="Pretraži firmu..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc"
          }}
        />
      </div>

      {/* LISTA */}
      <div style={{ marginTop: "30px" }}>

        {filteredJobs.map((job, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "12px",
              borderBottom: "1px solid #eee"
            }}
          >
            {/* LEVA STRANA */}
            <div>
              <strong>{index + 1}. {job.client}</strong>
              <p style={{ margin: 0, fontSize: "14px", color: "#666" }}>
                {job.city} • {job.address}
              </p>
            </div>

            {/* DESNA STRANA */}
            <div style={{ textAlign: "right" }}>
              <p style={{
  margin: 0,
  color: job.status === "done" ? "green" : "orange",
  fontWeight: "bold"
}}>
  {job.status === "done" ? "Završeno" : "U toku"}
</p>

              <p style={{ margin: 0, fontSize: "12px", color: "#888" }}>
                {job.date}
              </p>
            </div>
          </div>
        ))}

      </div>

    </div>
  );
}