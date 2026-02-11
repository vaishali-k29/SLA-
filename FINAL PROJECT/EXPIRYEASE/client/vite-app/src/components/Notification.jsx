
const Notification = ({ message, type }) => {
  if (!message) return null;

  const getBgColor = () => {
    if (type === "warning") return "#fff3cd"; 
    if (type === "danger") return "#f8d7da";    
    if (type === "expired") return "#f5c6cb";   
    return "#d1e7dd";                            
  };

  return (
    <div
      style={{
        backgroundColor: getBgColor(),
        padding: "10px",
        marginTop: "10px",
        borderRadius: "6px",
        fontWeight: "bold"
      }}
    >
      {message}
    </div>
  );
};

export default Notification;
