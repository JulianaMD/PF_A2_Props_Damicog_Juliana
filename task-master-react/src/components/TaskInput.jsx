import MyButton from "./MyButton";

function TaskInput() {
  return (
    <div className="task-input">
      <input type="text" placeholder="Enter a task..." />
      <MyButton label="Add Task" color="green" />
    </div>
  );
}

export default TaskInput;