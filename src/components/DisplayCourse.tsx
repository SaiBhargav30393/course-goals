import CourseGoal from "./CourseGoal";
import type { Goal } from "../App";
import InfoBox from "./InfoBox";
import type { ReactNode } from "react";

interface DisplayGoalsProps {
  goals: Goal[];
  handleDelete: (id: string) => void;
}

const DisplayCourse = ({ goals, handleDelete }: DisplayGoalsProps) => {
  if (goals.length === 0) {
    return <InfoBox mode="Hint">Add some goals!</InfoBox>;
  }

  let WarningBox: ReactNode;
  if (goals.length > 4) {
    WarningBox = (
      <InfoBox mode="Warning" severity="high">
        Dont push too much!
      </InfoBox>
    );
  }
  return (
    <>
      {WarningBox}
      <ul>
        {goals.map((g) => {
          return (
            <li key={g.id}>
              <CourseGoal title={g.title} id={g.id} handleDelete={handleDelete}>
                {g.description}
              </CourseGoal>
            </li>
          );
        })}
      </ul>
    </>
  );
};

export default DisplayCourse;
