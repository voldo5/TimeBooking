import RecordForm from "@components/RecordForm/RecordForm";
import Loader from "@components/Loader/Loader";
import Table from "@/components/Table/Table";
import FilterPanel from "@components/FilterPanel/FilterPanel";
import { recordFormConfig } from "@config/formConfigs";
import { useState } from "react";
import RecordService from "@services/recordService";
import { useUserStore, useRecordStore } from "@store/store";
import "./MainPage.css";

function MainPage({ isLoading }) {
  const [creatorOpen, setCreatorOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [filters, setFilters] = useState({});

  const authUser = useUserStore((state) => state.authUser);
  const records = useRecordStore((state) => state.records);

  const columns = [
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
    },
    {
      accessorKey: "task",
      header: "Task",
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
    {
      id: "command",
      header: "Command",
      cell: ({ row }) => (
        <div className="comButtons">
          <button
            className="editButton"
            onClick={() => openEditorWithRecord(row.original)}
          >
            Edit
          </button>
          <button
            className="deleteButton"
            onClick={() => deleteRecord(row.original)}
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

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
    await RecordService.createNewRecord(newRecord, setError);
  }

  async function updateRecord(updatedRecord, setError) {
    await RecordService.editRecord(updatedRecord, setError);
  }

  async function deleteRecord(deletedRecord) {
    await RecordService.deleteExistingRecord(deletedRecord);
  }

  return (
    <div className="mainContainer">
      <h1>Main Page</h1>
      <FilterPanel filters={filters} setFilters={setFilters} user={authUser} />
      {isLoading ? (
        <Loader />
      ) : (
        <Table data={records} columns={columns} filters={filters} />
      )}
      <button onClick={openCreator} className="recordFormButton">
        +
      </button>

      {creatorOpen && (
        <RecordForm
          user={authUser}
          setIsOpen={setCreatorOpen}
          initialData={editingRecord}
          onClose={closeCreator}
          onAdd={addRecord}
          onUpdate={updateRecord}
          config={recordFormConfig}
        />
      )}
    </div>
  );
}

export default MainPage;
