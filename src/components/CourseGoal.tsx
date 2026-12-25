import { type ReactNode } from "react";

interface CourseGoalProps {
  title: string;
  id: string;
  children: ReactNode;
  handleDelete: (id: string) => void;
}
const CourseGoal = ({ title, id, children, handleDelete }: CourseGoalProps) => {
  return (
    <>
      <div>
        <div>
          <h2>{title}</h2>
          <p>{children}</p>
        </div>
      </div>
      <button
        onClick={() => {
          handleDelete(id);
        }}
      >
        Delete
      </button>
    </>
  );
};

export default CourseGoal;
