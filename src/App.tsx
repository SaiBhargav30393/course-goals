import "./App.css";
import goalsImg from "./assets/goals.jpg";
import Header from "./components/Header";
import { useState } from "react";
import DisplayCourse from "./components/DisplayCourse";
import AddGoal from "./components/AddGoal";

export type Goal = {
  title: string;
  description: string;
  id: string;
};
function App() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const handleAdd = (title: string, description: string) => {
    const goal: Goal = {
      id: crypto.randomUUID(),
      title,
      description,
    };
    setGoals((prev) => [...prev, goal]);
  };
  const handleDelete = (id: string) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
  };
  return (
    <main>
      <Header srcImg={goalsImg} alt="A list of goals">
        <h1>Your Course Goals</h1>
      </Header>

      <AddGoal handleAdd={handleAdd} />

      <DisplayCourse goals={goals} handleDelete={handleDelete} />
    </main>
  );
}

export default App;
