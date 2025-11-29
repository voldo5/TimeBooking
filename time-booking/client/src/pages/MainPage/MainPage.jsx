import RecordForm from "@components/RecordForm/RecordForm";
import Table from "@/components/Table/Table";
import FilterPanel from "@components/FilterPanel/FilterPanel";
import { recordFormConfig } from "@config/formConfigs";
import { useState } from "react";
import "./MainPage.css";

const BaseUrl = "http://localhost:5000/server";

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
    try {
      const response = await fetch(`${BaseUrl}/record`, {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify(newRecord),
      });
      if (!response.ok) {
        console.log({ message: "User not added" });
        setError("User not added");
        return;
      }

      setData((data) => [newRecord, ...data]);
    } catch (e) {
      console.log({ error: e.message });
    }
  }

  async function updateRecord(updatedRecord, setError) {
    try {
      const response = await fetch(`${BaseUrl}/record/${updatedRecord.id}`, {
        method: "PUT",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify(updatedRecord),
      });
      if (!response.ok) {
        console.log({ message: "User not updated" });
        setError("User not updated");
        return;
      }
      setData((data) =>
        data.map((rec) => (rec.id === updatedRecord.id ? updatedRecord : rec))
      );
    } catch (e) {
      console.log({ error: e.message });
    }
  }

  async function deleteRecord(deletedRecordID) {
    try {
      const response = await fetch(`${BaseUrl}/record/${deletedRecordID}`, {
        method: "DELETE",
        headers: { "Content-type": "application/json" },
      });
      if (!response.ok) {
        console.log({ message: "User not deleted" });
        return;
      }
      setData((data) => data.filter((rec) => rec.id !== deletedRecordID));
    } catch (e) {
      console.log({ error: e.message });
    }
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
