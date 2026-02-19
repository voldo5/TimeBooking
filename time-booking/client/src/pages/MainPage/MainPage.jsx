import RecordForm from "@components/RecordForm/RecordForm";
import Loader from "@components/Loader/Loader";
import Table from "@/components/Table/Table";
import TopRightControls from "@components/TopRightControls/TopRightControls";
import FilterPanel from "@components/FilterPanel/FilterPanel";
import { getRecordFormConfig } from "@config/formConfigs";
import { useMemo, useState } from "react";
import RecordService from "@services/recordService";
import ProjectService from "@services/projectService";
import TaskService from "@services/taskService";
import useSyncedData from "@hooks/useSyncedData";
import { useUserStore, useProjectStore, useTaskStore } from "@/store/dataStore";
import "./MainPage.css";

function MainPage({ isLoading, logOut }) {
  const [creatorOpen, setCreatorOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [filters, setFilters] = useState({});

  const authUser = useUserStore((state) => state.authUser);
  const syncedRecords = useSyncedData("records");

  const tasks = useTaskStore((state) => state.tasks);
  const projects = useProjectStore((state) => state.projects);

  const enabledRecordFormConfig = useMemo(() => {
    const enabledProjectNames = projects
      .filter((project) => !project.disabled)
      .map((project) => project.name);

    return getRecordFormConfig(enabledProjectNames, tasks);
  }, [projects, tasks]);

  const allRecordFormConfig = useMemo(() => {
    const allProjectNames = projects.map((project) => project.name);

    return getRecordFormConfig(allProjectNames, tasks);
  }, [projects, tasks]);

  const columns = useMemo(
    () => [
      {
        accessorKey: "date",
        header: "Date",
        size: 100,
        filterFn: (row, columnId, filterValue) => {
          const { from, to } = filterValue || {};

          if (!from && !to) return true;

          const rowDate = new Date(row.getValue(columnId));

          if (from && rowDate < new Date(from)) return false;
          if (to && rowDate > new Date(to)) return false;

          return true;
        },
      },
      {
        accessorKey: "project",
        header: "Project",
        filterFn: "equals",
      },
      {
        accessorKey: "task",
        header: "Task",
        filterFn: "equals",
      },
      {
        accessorKey: "effort",
        header: "Effort",
        size: 70,
      },
      {
        accessorKey: "comment",
        header: "Comment",
        size: 300,
      },
      {
        accessorKey: "createdBy",
        header: "CreatedBy",
      },
      { //KD: it is better to create separate CellActions component
        id: "command",
        header: "Command",
        cell: ({ row }) => (
          <div className="comButtons">
            <button
              className="editButton"
              onClick={(event) => {
                event.stopPropagation();
                openEditorWithRecord(row.original);
              }}
            >
              Edit
            </button>
            <button
              className="deleteButton"
              onClick={(event) => {
                event.stopPropagation();
                deleteRecord(row.original);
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
    if (newRecord.project && !projects.includes(newRecord.project)) {
      await ProjectService.createProject(
        { name: newRecord.project },
        setError,
        true,
      );
    }
    if (newRecord.task && !tasks.includes(newRecord.task)) {
      await TaskService.createTask({ name: newRecord.task }, setError);
    }

    await RecordService.createNewRecord(newRecord, setError);
  }

  async function updateRecord(updatedRecord, setError) {
    if (updatedRecord.project && !projects.includes(updatedRecord.project)) {
      await ProjectService.createProject(
        { name: updatedRecord.project },
        setError,
        true,
      );
    }
    if (updatedRecord.task && !tasks.includes(updatedRecord.task)) {
      await TaskService.createTask({ name: updatedRecord.task }, setError);
    }

    await RecordService.editRecord(updatedRecord, setError);
  }

  async function deleteRecord(deletedRecord) {
    await RecordService.deleteExistingRecord(deletedRecord);
  }

  return (
    <div className="mainContainer">
      <h1>Main Page</h1>
      <FilterPanel
        config={allRecordFormConfig}
        setFilters={setFilters}
        filters={filters}
      />
      {isLoading ? (
        <Loader />
      ) : (
        <Table data={syncedRecords} columns={columns} filters={filters} />
      )}
      <TopRightControls
        onCreate={openCreator}
        filters={filters}
        logOut={logOut}
      />

      {creatorOpen && (
        <RecordForm
          user={authUser}
          setIsOpen={setCreatorOpen}
          initialData={editingRecord}
          onClose={closeCreator}
          onAdd={addRecord}
          onUpdate={updateRecord}
          config={enabledRecordFormConfig}
        />
      )}
    </div>
  );
}

export default MainPage;
