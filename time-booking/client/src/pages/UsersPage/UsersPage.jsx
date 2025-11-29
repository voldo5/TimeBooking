import RecordForm from "@components/RecordForm/RecordForm";
import Table from "@/components/Table/Table";
import FilterPanel from "@components/FilterPanel/FilterPanel";
import { userFormConfig } from "@config/formConfigs";
import { useState } from "react";
import "./UsersPage.css";

const BaseUrl = "http://localhost:5000/server";

function UsersPage({ user, users, setUsers }) {
  const [creatorOpen, setCreatorOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  // const [filters, setFilters] = useState({});

  const columns = [
    {
      accessorKey: "username",
      header: "Username",
    },
    {
      accessorKey: "role",
      header: "Role",
    },
    {
      accessorKey: "password",
      header: "Password",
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
      const response = await fetch(`${BaseUrl}/user`, {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify(newRecord),
      });
      if (!response.ok) {
        console.log({ message: "Record not added" });
        setError("Record not added");
        return;
      }

      setUsers((data) => [newRecord, ...data]);
    } catch (e) {
      console.log({ error: e.message });
    }
  }

  async function updateRecord(updatedRecord, setError) {
    try {
      const response = await fetch(`${BaseUrl}/user/${updatedRecord.id}`, {
        method: "PUT",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify(updatedRecord),
      });
      if (!response.ok) {
        console.log({ message: "Record not updated" });
        setError("Record not updated");
        return;
      }
      setUsers((data) =>
        data.map((rec) => (rec.id === updatedRecord.id ? updatedRecord : rec))
      );
    } catch (e) {
      console.log({ error: e.message });
    }
  }

  async function deleteRecord(deletedRecordID) {
    try {
      const response = await fetch(`${BaseUrl}/user/${deletedRecordID}`, {
        method: "DELETE",
        headers: { "Content-type": "application/json" },
      });
      if (!response.ok) {
        console.log({ message: "Record not deleted" });
        return;
      }
      setUsers((data) =>
        data.filter((rec) => rec.id !== deletedRecordID)
      );
    } catch (e) {
      console.log({ error: e.message });
    }
  }

  return (
    <div className="userContainer">
      <h1> Users Page</h1>
      {/* <FilterPanel filters={filters} setFilters={setFilters} user={user} /> */}
      <Table data={users} columns={columns} />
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
          config={userFormConfig}
          users={users}
        />
      )}
    </div>
  );
}

export default UsersPage;
