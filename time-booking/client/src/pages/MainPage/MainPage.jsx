import RecordForm from "@components/RecordForm/RecordForm";
import Table from "@/components/Table/Table";
import FilterPanel from "@components/FilterPanel/FilterPanel";
import { recordFormConfig } from "@config/formConfigs";
import { useState } from "react";
import RecordService from "@services/recordService";
import "./MainPage.css";

function MainPage({ user, data, setData }) {
  const [creatorOpen, setCreatorOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [filters, setFilters] = useState({});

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
            onClick={() => deleteRecord(row.original.id)}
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
    const response = await RecordService.createNewRecord(newRecord, setError);
    if (response?.message) {
      console.log(response);
      return;
    }

    setData((data) => [newRecord, ...data]);
  }

  async function updateRecord(updatedRecord, setError) {
    const response = await RecordService.editRecord(updatedRecord, setError);
    if (response?.message) {
      console.log(response);
      return;
    }
    setData((data) =>
      data.map((rec) => (rec.id === updatedRecord.id ? updatedRecord : rec))
    );
  }

  async function deleteRecord(deletedRecordID) {
    const response = await RecordService.deleteExistingRecord(deletedRecordID);
    if (response?.message) {
      console.log(response);
      return;
    }
    setData((data) => data.filter((rec) => rec.id !== deletedRecordID));
  }

  return (
    <div className="mainContainer">
      <h1>Main Page</h1>
      <FilterPanel filters={filters} setFilters={setFilters} user={user} />
      <Table data={data} columns={columns} filters={filters} />
      <button onClick={openCreator} className="recordFormButton">
        +
      </button>
      {creatorOpen && (
        <RecordForm
          user={user}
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
