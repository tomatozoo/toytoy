import { Creature } from "./Creature";
import "./App.css";

function App() {
  return (
    <main className="page">
      <h1>말랑이</h1>
      <p>눌러보고, 끌어보고, 괴롭혀보세요.</p>

      <Creature />
    </main>
  );
}

export default App;