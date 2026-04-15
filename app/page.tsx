
// CONTROLLER

// Radi:

// ✔ čuva state (jobs, selectedJob…)
// ✔ upravlja logikom
// ✔ šalje podatke komponentama

"use client";

import { useEffect, useState } from "react";

import DashboardGrid from "@/components/dashboard/DashboardGrid";
import MobileDayView from "@/components/dashboard/MobileDayView";
import JobModal from "@/components/dashboard/JobModal";

// TYPE
type Job = {
  id: number;
  client: string;
  date: string;
  city: string;
  address: string;
  floor: string;
  contact: string;
  work: string;
  note: string;
};

export default function Dashboard() {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [editMode, setEditMode] = useState(false);

  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // 📱 DETECT MOBILE
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // 📅 LOAD JOBS
  useEffect(() => {
    const savedJobs = localStorage.getItem("jobs");
    if (savedJobs) {
      setJobs(JSON.parse(savedJobs));
    }
  }, []);

  // 📅 AUTO SELECT TODAY
  useEffect(() => {
    const today = new Date();
    const day = today.getDay();

    const index = day === 0 ? 0 : day - 1;

    if (index >= 0 && index <= 4) {
      setActiveDayIndex(index);
    }
  }, []);

  // ⬅️➡️ NAVIGATION
  const prevDay = () => {
    setActiveDayIndex((prev) => (prev === 0 ? 0 : prev - 1));
  };

  const nextDay = () => {
    setActiveDayIndex((prev) => (prev === 4 ? 4 : prev + 1));
  };

  // 🗑 DELETE
  const deleteJob = (jobId: number) => {
    const updated = jobs.filter((job) => job.id !== jobId);
    setJobs(updated);
    localStorage.setItem("jobs", JSON.stringify(updated));
    setSelectedJob(null);
    setEditMode(false);
  };

  // 💾 SAVE EDIT
  const saveEdit = () => {
    if (!selectedJob) return;

    const updated = jobs.map((job) =>
      job.id === selectedJob.id ? selectedJob : job
    );

    setJobs(updated);
    localStorage.setItem("jobs", JSON.stringify(updated));
    setSelectedJob(null);
    setEditMode(false);
  };

  // 📅 FORMAT DATE
  const formatDate = (date: Date) => {
    return date.toLocaleDateString("sr-RS", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  // 📅 GENERATE WEEK DAYS
  const getStartOfWeek = () => {
    const today = new Date();
    const day = today.getDay();
    const diff = day === 0 ? -6 : 1 - day;

    const monday = new Date(today);
    monday.setDate(today.getDate() + diff);

    return monday;
  };

  const startOfWeek = getStartOfWeek();

  const days = ["Ponedeljak", "Utorak", "Sreda", "Četvrtak", "Petak"].map(
    (name, index) => {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + index);

      return { name, date };
    }
  );

  // 📅 MONTH + WEEK
  const today = new Date();

  const getMonthName = (date: Date) => {
    const months = [
      "Januar", "Februar", "Mart", "April", "Maj", "Jun",
      "Jul", "Avgust", "Septembar", "Oktobar", "Novembar", "Decembar"
    ];
    return months[date.getMonth()];
  };

  const getWeekOfMonth = (date: Date) => {
    const firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
    const dayOfMonth = date.getDate();
    return Math.ceil((dayOfMonth + firstDay.getDay()) / 7);
  };

  const monthName = getMonthName(today);
  const weekNumber = getWeekOfMonth(today);

  return (
    <div style={{ padding: "40px" }}>
      {/* TITLE */}
      <h1 style={{
        color: "#2563EB",
        fontSize: "25px",
        fontWeight: "bold",
        fontStyle: "italic"
      }}>
        NITEA
      </h1>

      {/* MONTH + WEEK */}
      <div style={{ marginBottom: "20px" }}>
        <h2>{monthName} {today.getFullYear()}</h2>
        <p style={{
          color: "#666",
          textAlign: "center",
          fontSize: "22px"
        }}>
          Radna nedelja {weekNumber}
        </p>
      </div>

      {/* MOBILE VIEW */}
      <MobileDayView
        isMobile={isMobile}
        days={days}
        activeDayIndex={activeDayIndex}
        prevDay={prevDay}
        nextDay={nextDay}
        formatDate={formatDate}
      />

      {/* GRID */}
      <DashboardGrid
        days={days}
        jobs={jobs}
        isMobile={isMobile}
        activeDayIndex={activeDayIndex}
        setSelectedJob={setSelectedJob}
        setEditMode={setEditMode}
        formatDate={formatDate}
      />

      {/* MODAL */}
      <JobModal
        selectedJob={selectedJob}
        editMode={editMode}
        setSelectedJob={setSelectedJob}
        setEditMode={setEditMode}
        saveEdit={saveEdit}
        deleteJob={deleteJob}
      />
    </div>
  );
}