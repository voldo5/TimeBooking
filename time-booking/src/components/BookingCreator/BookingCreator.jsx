import { taskNames, projectNames } from "@config/dataForRecords";
import { useState } from "react";
import { getTodayDateString } from "@utils/generateDate";
import CloseButton from "@components/CloseButton/CloseButton";
import "./BookingCreator.css";

function BookingCreator({ setIsOpen }) {
  const [date, setDate] = useState(`${getTodayDateString()}`);
  const [effort, setEffort] = useState("");
  const [project, setProject] = useState(`${projectNames[0]}`);
  const [task, setTask] = useState(`${taskNames[0]}`);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!date.trim() || !effort.trim() || !project.trim() || !task.trim()) {
      setError("All fields are required!!!");
      return;
    }

    setError("");
    setIsOpen(false);
  }

  return (
    <div className="bookingCreatorPage">
      <div className="bookingCreatorContainer">
        <h2>Create a new record</h2>
        <form onSubmit={handleSubmit}>
          <label>Date:</label>
          <input
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
            }}
          />

          <label>Project:</label>
          <select
            name="projects"
            id="projects"
            onChange={(e) => {
              setProject(e.target.value);
            }}
          >
            {projectNames.map((project, index) => {
              return (
                <option value={project} key={index}>
                  {project}
                </option>
              );
            })}
          </select>

          <label>Task:</label>
          <select
            name="tasks"
            id="tasks"
            onChange={(e) => {
              setTask(e.target.value);
            }}
          >
            {taskNames.map((task, index) => {
              return (
                <option value={task} key={index}>
                  {task}
                </option>
              );
            })}
          </select>

          <label>Effort:</label>
          <input
            type="number"
            value={effort}
            onChange={(e) => {
              setEffort(e.target.value);
            }}
          />

          <label>Comment:</label>
          <textarea
            name="сomment"
            id="сomment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          ></textarea>

          {error && <div style={{ color: "red" }}>{error}</div>}
          <input type="submit" value="Submit" />
        </form>
        <CloseButton setIsOpen={setIsOpen} />
      </div>
    </div>
  );
}

export default BookingCreator;
