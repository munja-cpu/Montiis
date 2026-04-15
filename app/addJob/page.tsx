//forma za dodavanje posla

"use client";

import { useState } from "react";

type Job = {
  client: string;
  date: string;
  city: string;
  address: string;
  floor: string;
  contact: string;
  telephone: string;
  work: string;
  note: string;
  status: string;
};

export default function AddJobPage() {
  const [form, setForm] = useState({
    client: "",
    date: "",
    city: "",
    address: "",
    floor: "",
    contact: "",
    telephone: "",
    work: "",
    note: "",
  });

  const [jobs, setJobs] = useState<Job[]>([]);
  const [showToast, setShowToast] = useState(false); // Uspesno dodat posao

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const addJob = (e: React.FormEvent) => {
    e.preventDefault();

    const savedJobs = localStorage.getItem("jobs");
    const parsedJobs = savedJobs ? JSON.parse(savedJobs) : [];

    const newJob = {
  id: Date.now(),
  ...form,
  status: "pending"
};

    const updatedJobs = [...parsedJobs, newJob];
    setShowToast(true);

setTimeout(() => {
  setShowToast(false);
}, 3000);
    localStorage.setItem("jobs", JSON.stringify(updatedJobs));

    setForm({
      client: "",
      date: "",
      city: "",
      address: "",
      floor: "",
      contact: "",
      telephone: "",
      work: "",
      note: "",
    });
  };

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* CARD */}
      <div
        style={{
          width: "400px",
          background: "white",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>Dodaj posao</h2>

        <form
          onSubmit={addJob}
          style={{ display: "flex", flexDirection: "column", gap: "10px" }}
        >
          <input name="client" placeholder="Ime firme" value={form.client} onChange={handleChange} />
          <input type="date" name="date" value={form.date} onChange={handleChange} />
          <input name="city" placeholder="Grad" value={form.city} onChange={handleChange} />
          <input name="address" placeholder="Adresa" value={form.address} onChange={handleChange} />
          <input name="floor" placeholder="Sprat" value={form.floor} onChange={handleChange} />
          <input name="contact" placeholder="Kontakt" value={form.contact} onChange={handleChange} />
          <input name="telephone" placeholder="Telefon" value={form.telephone} onChange={handleChange} />
          <input name="work" placeholder="Šta se radi" value={form.work} onChange={handleChange} />
          <input name="note" placeholder="Napomena" value={form.note} onChange={handleChange} />

          <button
            type="submit"
            style={{
              marginTop: "10px",
              padding: "10px",
              background: "#2563EB",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Sačuvaj posao
          </button>
        </form>
      </div>
      {showToast && (
  <div
    style={{
      position: "fixed",
      top: "30px",
      right: "30px",
      background: "#16a34a",
      color: "white",
      padding: "12px 20px",
      borderRadius: "8px",
      boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
      fontSize: "14px"
    }}
  >
    Posao uspešno dodat ✅
  </div>
)}
    </div>
    
  );
}