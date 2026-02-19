import { useMemo, useState } from "react";
import Table from "@/components/Table/Table";
import RecordForm from "@components/RecordForm/RecordForm";
import { getProjectsTasksFormConfig } from "@config/formConfigs";
import {
  // useTaskStore,
  useUserStore,
  useRecordStore,
} from "@/store/dataStore";
import { useConfirmStore } from "@/store/modalWindowStore";
import ProjectService from "@services/projectService";
import TaskService from "@services/taskService";
import RecordService from "@/services/recordService";
import TopRightControls from "@components/TopRightControls/TopRightControls";
import FilterPanel from "@components/FilterPanel/FilterPanel";
import useSyncedData from "@hooks/useSyncedData";

import "./ProjectsTasksPage.css";

function ProjectsTasks({ logOut }) {
  const [creatorOpen, setCreatorOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [filters, setFilters] = useState({});

  const openConfirm = useConfirmStore((state) => state.open);

  const data = useRecordStore((state) => state.records);
  const syncedProjects = useSyncedData("projects");
  // const tasks = useTaskStore((state) => state.tasks);
  const authUser = useUserStore((state) => state.authUser);
  const users = useUserStore((state) => state.users);

  const formConfig = useMemo(() => {
    const projectAdmins = users
      .filter((user) => user.role === "ProjectAdmin")
      .map((user) => user.username);

    return getProjectsTasksFormConfig(["", ...projectAdmins]);
  }, [users]);

  const formattedConfig = useMemo(
    () =>
      formConfig.fields.map((field) => {
        if (field.name === "projectAdmin") {
          return {
            ...field,
            options: field.options.slice(1),
          };
        }
        return field;
      }),
    [formConfig],
  );

  const projectsColumns = useMemo(
    () => [
      { accessorKey: "name", header: "Project" },
      {
        accessorKey: "projectAdmin",
        header: "Project Admin",
        filterFn: "equals",
      },
      {
        id: "command",
        header: "Command",
        cell: ({ row }) => ( //KD: it is better to create CellAction component and it looks like it can be common for MainPage too ?
          <div className="comButtons">
            <button
              className="editButton"
              onClick={(event) => {
                event.stopPropagation();
                openEditorWithRecord({ type: "Project", ...row.original });
              }}
            >
              Edit
            </button>
            <button
              className="deleteButton"
              onClick={(event) => {
                event.stopPropagation();
                deleteRecord({ type: "Project", ...row.original });
              }}
            >
              Delete
            </button>
          </div>
        ),
      },
    ],
    [],
  );

  // const tasksColumns = useMemo(
  //   () => [
  //     { id: "task", header: "Task", accessorFn: (row) => row },
  //     {
  //       id: "command",
  //       header: "Command",
  //       cell: ({ row }) => (
  //         <div className="comButtons">
  //           <button
  //             className="editButton"
  //             onClick={() =>
  //               openEditorWithRecord({ type: "Task", name: row.original })
  //             }
  //           >
  //             Edit
  //           </button>
  //           <button
  //             className="deleteButton"
  //             onClick={() => deleteRecord({ type: "Task", name: row.original })}
  //           >
  //             Delete
  //           </button>
  //         </div>
  //       ),
  //     },
  //   ],
  //   [],
  // );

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
      const deletedRecords = data.filter(
        (record) => record.project == deletedRecord.name,
      );
      if (deletedRecords.length >= 1) {
        openConfirm(
          `Project delete warning`,
          `You can't delete "${deletedRecord.name}" project while there are records associated with it. Do you want to delete all ${deletedRecords.length} records that include "${deletedRecord.name}" project?`,
          async () => {
            const success = await RecordService.deleteExistingRecords(
              deletedRecord.name,
            );
            if (success) {
              await ProjectService.deleteProject(deletedRecord);
            }
          },
        );
      } else {
        await ProjectService.deleteProject(deletedRecord);
      }
    } else {
      await TaskService.deleteTask(deletedRecord);
    }
  }

  return (
    <div className="projectsTasksContainer">
      {/* <h1>Projects / Tasks</h1> */}
      <h1>Projects</h1>

      <FilterPanel
        config={{ ...formConfig, fields: formattedConfig }}
        setFilters={setFilters}
        filters={filters}
      />
      <div className="tablesRow">
        <div className="tableBlock">
          <Table
            data={syncedProjects}
            columns={projectsColumns}
            filters={filters}
          />
        </div>

        {/* <div className="tableBlock">
          <Table data={tasks} columns={tasksColumns} />
        </div> */}
      </div>

      <TopRightControls onCreate={openCreator} logOut={logOut} />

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
