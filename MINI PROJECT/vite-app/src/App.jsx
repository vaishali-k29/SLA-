import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Doctor from "./pages/Doctor";
import BookAppointment from "./pages/BookAppointment";
import MyAppointment from "./pages/MyAppointment";

function App() {
  return (
    <BrowserRouter>
      <div>

        <nav style={{ display: "flex", gap: "20px", padding: "10px" }}>
          <Link to="/">Home</Link>
          <Link to="/doctors">Doctors</Link>
          <Link to="/book">Book Appointment</Link>
          <Link to="/myappointments">My Appointments</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<Doctor />} />
          <Route path="/bk" element={<BookAppointment />} />
          <Route path="/myappointments" element={<MyAppointment />} />
        </Routes>
      </div>
    </BrowserRouter>
    
  );
}

export default App;

