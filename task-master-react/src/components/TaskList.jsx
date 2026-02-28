import TaskItem from "./TaskItem";

function TaskList() {
  return (
    <ul className="task-list">
      <TaskItem taskName="Study React" />
      <TaskItem taskName="Finish Assignment" />
      <TaskItem taskName="Drink Coffee ☕" />
    </ul>
  );
}

export default TaskList;