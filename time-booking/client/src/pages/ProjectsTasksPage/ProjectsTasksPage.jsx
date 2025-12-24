import { useMemo, useState } from "react";
import Table from "@/components/Table/Table";
import RecordForm from "@components/RecordForm/RecordForm";
import CreateRecordButton from "@components/CreateRecordButton/CreateRecordButton";
import { getProjectsTasksFormConfig } from "@config/formConfigs";
import { useProjectStore, useTaskStore, useUserStore } from "@store/store";
import ProjectService from "@services/projectService";
import TaskService from "@services/taskService";

import "./ProjectsTasksPage.css";

function ProjectsTasks() {
  const [creatorOpen, setCreatorOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

  const projects = useProjectStore((state) => state.projects);
  const tasks = useTaskStore((state) => state.tasks);
  const authUser = useUserStore((state) => state.authUser);

  const formConfig = useMemo(() => getProjectsTasksFormConfig(), []);

  const projectsColumns = useMemo(
    () => [
      { id: "project", header: "Project", accessorFn: (row) => row },
      {
        id: "command",
        header: "Command",
        cell: ({ row }) => (
          <div className="comButtons">
            <button
              className="editButton"
              onClick={() =>
                openEditorWithRecord({
                  type: "Project",
                  name: row.original,
                })
              }
            >
              Edit
            </button>
            <button
              className="deleteButton"
              onClick={() =>
                deleteRecord({ type: "Project", name: row.original })
              }
            >
              Delete
            </button>
          </div>
        ),
      },
    ],
    []
  );

  const tasksColumns = useMemo(
    () => [
      { id: "task", header: "Task", accessorFn: (row) => row },
      {
        id: "command",
        header: "Command",
        cell: ({ row }) => (
          <div className="comButtons">
            <button
              className="editButton"
              onClick={() =>
                openEditorWithRecord({ type: "Task", name: row.original })
              }
            >
              Edit
            </button>
            <button
              className="deleteButton"
              onClick={() => deleteRecord({ type: "Task", name: row.original })}
            >
              Delete
            </button>
          </div>
        ),
      },
    ],
    []
  );

  function openCreator() {
    setEditingRecord(null);
    setCreatorOpen(true);
  }

  function openEditorWithRecord(record) {
    setEditingRecord(record);
    setCreatorOpen(true);
  }

  function closeCreator() {
    setCreatorOpen(false);
    setEditingRecord(null);
  }

  async function addRecord(newRecord, setError) {
    if (newRecord.type === "Project") {
      await ProjectService.createProject(newRecord, setError);
    } else {
      await TaskService.createTask(newRecord, setError);
    }
  }

  async function updateRecord(updatedRecord, setError) {
    if (updatedRecord.type === "Project") {
      await ProjectService.editProject(updatedRecord, setError);
    } else {
      await TaskService.editTask(updatedRecord, setError);
    }
  }

  async function deleteRecord(deletedRecord) {
    if (deletedRecord.type === "Project") {
      await ProjectService.deleteProject(deletedRecord);
    } else {
      await TaskService.deleteTask(deletedRecord);
    }
  }

  return (
    <div className="projectsTasksContainer">
      <h1>Projects / Tasks</h1>

      <div className="tablesRow">
        <div className="tableBlock">
          <Table data={projects} columns={projectsColumns} />
        </div>

        <div className="tableBlock">
          <Table data={tasks} columns={tasksColumns} />
        </div>
      </div>

      <CreateRecordButton openCreator={openCreator} position={"absolute"} />

      {creatorOpen && (
        <RecordForm
          user={authUser}
          setIsOpen={setCreatorOpen}
          initialData={editingRecord}
          onClose={closeCreator}
          onAdd={addRecord}
          onUpdate={updateRecord}
          config={formConfig}
        />
      )}
    </div>
  );
}

export default ProjectsTasks;
