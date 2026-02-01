import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
import PaymentGateway from "./payment.jsx";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/payment" element={<PaymentGateway />} />
      </Routes>
    </Router>
      
   
  );
}

export default App;
