import { taskNames, projectNames } from "@config/dataForRecords";
import { useState } from "react";
import { getTodayDateString } from "@utils/generateDate";
import CloseButton from "@components/CloseButton/CloseButton";
import { generateID } from "@utils/generateId";
import "./RecordForm.css";

function RecordForm({
  isOpen,
  user,
  setIsOpen,
  initialData,
  onClose,
  onAdd,
  onUpdate,
}) {
  const [date, setDate] = useState(initialData?.date || getTodayDateString());
  const [effort, setEffort] = useState(initialData?.effort || 0);
  const [project, setProject] = useState(
    initialData?.project || projectNames[0]
  );
  const [task, setTask] = useState(initialData?.task || taskNames[0]);
  const bookingId = initialData?.bookingId || generateID();
  const [comment, setComment] = useState(
    initialData?.comment || `comment to booking ${bookingId}`
  );

  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!date || !Number(effort) > 0 || !project || !task) {
      setError("All fields are required!!!");
      return;
    }

    const record = {
      date,
      effort,
      project,
      task,
      comment,
      createdBy: user.username,
      bookingId: bookingId,
    };

    if (initialData) {
      onUpdate && onUpdate(record);
    } else {
      onAdd && onAdd(record);
    }

    setIsOpen(false);
    isOpen && onClose();
  }

  return (
    <div className="recordFormPage">
      <div className="recordFormContainer">
        {initialData ? <h2>Edit record</h2> : <h2>Create a new record</h2>}

        <form onSubmit={handleSubmit}>
          <label>*Date:</label>
          <input
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
            }}
          />

          <label>*Project:</label>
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

          <label>*Task:</label>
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

          <label>*Effort:</label>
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

export default RecordForm;
