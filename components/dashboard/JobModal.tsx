// popup posla:

// Detalji posla
// Edit / Delete

// ✔ edituje posao
// ✔ briše posao

import { Phone } from "lucide-react"; //Ikonice

type Job = {
  id: number;
  client: string;
  date: string;
  city: string;
  address: string;
  floor: string;
  contact: string;
  phone: string;
  work: string;
  note: string;
};

export default function JobModal({
  selectedJob,
  editMode,
  setSelectedJob,
  setEditMode,
  saveEdit,
  deleteJob
}: any) {

  //  STIL ZA BUTTONE
  const buttonStyle = {
    flex: 1,
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px",
    transition: "all 0.2s ease"
  };

  // STIL ZA JOB OBLACIC
  const textStyle = {
    fontSize: "14px",
    lineHeight: "1.5",
    color: "#334155"
  };

  // STIL ZA LABEL, JOB OBLACIC
  const labelStyle = {
    fontWeight: "600",
    marginRight: "5px"
  };

  if (!selectedJob) return null;

  // Stil za edit posla
  const inputStyle = {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #E2E8F0",
    fontSize: "14px",
    outline: "none"
  };

  return (
    <div
      onClick={() => {
        setSelectedJob(null);
        setEditMode(false);
      }}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.4)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
        padding: "15px"
      }}
    >

      {/* UNUTRAŠNJI MODAL */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "white",
          width: "100%",
          maxWidth: "420px",
          padding: "24px",
          borderRadius: "16px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.2)"
        }}
      >

        {/* HEADER */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <div></div>

          <button
            onClick={() => {
              setSelectedJob(null);
              setEditMode(false);
            }}
            style={{
              border: "none",
              background: "transparent",
              fontSize: "18px",
              cursor: "pointer"
            }}
          >
            ✕
          </button>
        </div>

        {/* KLIJENT */}
        <h2 style={{
          textAlign: "center",
          marginBottom: "10px",
          color: "#0F172A",
          fontSize: "22px",
          fontWeight: "700",
          letterSpacing: "0.3px"
        }}>
          {selectedJob.client}
        </h2>

        {/* DATUM */}
        <p style={{
          textAlign: "center",
          fontSize: "13px",
          color: "#94A3B8",
          marginBottom: "20px",
          fontWeight: "500"
        }}>
          {selectedJob.date}
        </p>

        {/* INFO */}
        <div style={{ display: "grid", gap: "10px" }}>

          {!editMode ? (

            // 👇 VIEW MODE
            <>
              <div style={{ display: "grid", gap: "14px" }}>

                {/* GRAD */}
                <div>
                  <div style={{
                    fontSize: "12px",
                    color: "#64748B",
                    marginBottom: "2px"
                  }}>
                    
                  </div>
                  <div style={{
                    fontSize: "15px",
                    fontWeight: "500",
                    color: "#0F172A"
                  }}>
                    {selectedJob.city}
                  </div>
                </div>

                {/* ADRESA */}
                <div>
                  <div style={{
                    fontSize: "12px",
                    color: "#64748B",
                    marginBottom: "2px"
                  }}>
                    
                  </div>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      selectedJob.address + " " + selectedJob.city
                    )}`}
                    target="_blank"
                    style={{
                      fontSize: "15px",
                      fontWeight: "500",
                      color: "#2563EB",
                      textDecoration: "none"
                    }}
                  >
                    {selectedJob.address}
                  </a>
                </div>

                {/* SPRAT */}
                <div>
                  <div style={{
                    fontSize: "12px",
                    color: "#64748B",
                    marginBottom: "2px"
                  }}>Sprat:
                    
                  </div>
                  <div style={{
                    fontSize: "15px",
                    fontWeight: "500",
                    color: "#0F172A"
                  }}>
                    {selectedJob.floor}
                  </div>
                </div>

                {/* KONTAKT */}
                <div>
                  <div style={{
                    fontSize: "12px",
                    color: "#64748B",
                    marginBottom: "2px"
                  }}>
                    
                  </div>
                  <div style={{
                    fontSize: "15px",
                    fontWeight: "500",
                    color: "#0F172A"
                  }}>
                    {selectedJob.contact}
                  </div>
                </div>

                {/* TELEFON */}
                <div>
                  {selectedJob.phone?.trim() && (
  <div>
    <div style={{
      fontSize: "12px",
      color: "#64748B",
      marginBottom: "2px"
    }}>
    </div>

    <a
      href={`tel:${selectedJob.phone}`}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "6px",
        fontSize: "15px",
        fontWeight: "500",
        color: "#0F172A",
        textDecoration: "none",
        fontStyle: "italic"
        
      }}
    >
      <Phone size={16} />
      {selectedJob.phone}
    </a>
  </div>
)}
                </div>

                {/* POSAO */}
                <div>
                  <div style={{
                    fontSize: "12px",
                    color: "#64748B",
                    marginBottom: "2px"
                  }}>
                    
                  </div>
                  <div style={{
                    fontSize: "15px",
                    fontWeight: "500",
                    color: "#0F172A"
                  }}>
                    {selectedJob.work}
                  </div>
                </div>

                {/* NAPOMENA */}
                {selectedJob.note && (
  <div style={{
    gridColumn: "span 2",
    background: "#FEF2F2",
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #FECACA"
  }}>
    <div style={{
      fontSize: "12px",
      color: "#991B1B",
      marginBottom: "4px"
    }}>
      Napomena
    </div>
    <div style={{
      fontSize: "14px",
      color: "#7F1D1D"
    }}>
      {selectedJob.note}
    </div>
  </div>
)}

              </div>
            </>

          ) : (

            // 👇 EDIT MODE
            <>
              <input
                style={inputStyle}
                value={selectedJob.client}
                onChange={(e) =>
                  setSelectedJob({ ...selectedJob, client: e.target.value })
                }
                placeholder="Klijent"
              />

              <input
                type="date"
                style={inputStyle}
                value={selectedJob.date}
                onChange={(e) =>
                  setSelectedJob({ ...selectedJob, date: e.target.value })
                }
              />

              <input
                style={inputStyle}
                value={selectedJob.city}
                onChange={(e) =>
                  setSelectedJob({ ...selectedJob, city: e.target.value })
                }
                placeholder="Grad"
              />

              <input
                style={inputStyle}
                value={selectedJob.address}
                onChange={(e) =>
                  setSelectedJob({ ...selectedJob, address: e.target.value })
                }
                placeholder="Adresa"
              />

              <input
                style={inputStyle}
                value={selectedJob.floor}
                onChange={(e) =>
                  setSelectedJob({ ...selectedJob, floor: e.target.value })
                }
                placeholder="Sprat"
              />

              <input
                style={inputStyle}
                value={selectedJob.contact}
                onChange={(e) =>
                  setSelectedJob({ ...selectedJob, contact: e.target.value })
                }
                placeholder="Kontakt"
              />

              <input
                style={inputStyle}
                value={selectedJob.phone}
                onChange={(e) =>
                  setSelectedJob({ ...selectedJob, phone: e.target.value })
                }
                placeholder="Telefon"
              />

              <input
                style={inputStyle}
                value={selectedJob.work}
                onChange={(e) =>
                  setSelectedJob({ ...selectedJob, work: e.target.value })
                }
                placeholder="Posao"
              />

              <textarea
                style={{
                  ...inputStyle,
                  minHeight: "70px"
                }}
                value={selectedJob.note}
                onChange={(e) =>
                  setSelectedJob({ ...selectedJob, note: e.target.value })
                }
                placeholder="Napomena"
              />

              <button
                onClick={() => {
                  saveEdit();
                  setEditMode(false);
                }}
                style={{
                  marginTop: "10px",
                  padding: "10px",
                  background: "#16A34A",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer"
                }}
              >
                Sačuvaj izmene
              </button>
            </>

          )}

        </div>

        {/* BUTTONS */}

        <div style={{
          display: "flex",
          gap: "10px",
          marginTop: "20px"
        }}>
          <button
            onClick={() => {
              console.log("EDIT CLICK");
              setEditMode(true);
            }}
            style={{
              flex: 1,
              padding: "10px",
              background: "#2563EB",
              color: "white",
              border: "none",
              borderRadius: "8px"
            }}
          >
            Edit
          </button>

          <button
            onClick={() => deleteJob(selectedJob.id)}
            style={{
              ...buttonStyle,
              background: "#DC2626",
              color: "white"
            }}
          >
            Delete
          </button>
        </div>

      </div>
    </div>
  );
}