// mobile UI:

// ← Ponedeljak →
// 14.04.2026

// ✔ navigacija po danima
// ✔ samo za telefon




export default function MobileDayView({
  isMobile,
  days,
  activeDayIndex,
  prevDay,
  nextDay,
  formatDate
}: any) {

  if (!isMobile) return null;

  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "10px"
    }}>
      <button onClick={prevDay}>←</button>

      <div>
        <strong>{days[activeDayIndex].name}</strong>
        <p style={{ margin: 0, fontSize: "12px" }}>
          {formatDate(days[activeDayIndex].date)}
        </p>
      </div>

      <button onClick={nextDay}>→</button>
    </div>
  );
}