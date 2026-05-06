import { useEffect } from "react";
import { fetchNotifications } from "./services/api";

function App() {
  useEffect(() => {
    fetchNotifications();
  }, []);

  return (
    <div>
      <h1>AffordMed Test</h1>
    </div>
  );
}

export default App;