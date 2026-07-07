function Navbar() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#0B5FB8",
        color: "white",
        padding: "20px 32px",
        height: "70px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.12)",
      }}
    >
      <h3 style={{ fontSize: "32px", fontWeight: "800", margin: 0 }}>🏥 Hospital Management System</h3>

      <div style={{ fontSize: "18px", fontWeight: "700" }}>
        👤 <span style={{fontSize:18,fontWeight:700}}>Admin</span>
      </div>
    </div>
  );
}

export default Navbar;