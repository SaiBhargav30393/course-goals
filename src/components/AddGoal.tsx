import { useRef } from "react";

interface AddGoalProps {
  handleAdd: (title: string, description: string) => void;
}

const AddGoal = ({ handleAdd }: AddGoalProps) => {
  const titleRef = useRef<HTMLInputElement>(null);
  const desRef = useRef<HTMLInputElement>(null);
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleAdd(titleRef.current?.value ?? "", desRef.current?.value ?? "");
    e.currentTarget.reset();
    titleRef.current?.focus();
  };
  return (
    <form onSubmit={handleSubmit}>
      <p>
        <label htmlFor="goal">Your Goal</label>
        <input id="goal" type="text" ref={titleRef} placeholder="Title" />
      </p>
      <p>
        <label htmlFor="desc">Short summary</label>
        <input id="desc" type="text" placeholder="Description" ref={desRef} />
      </p>
      <p>
        <button type="submit">Add Goal</button>
      </p>
    </form>
  );
};

export default AddGoal;
