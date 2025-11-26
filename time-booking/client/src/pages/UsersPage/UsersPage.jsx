import RecordForm from "@components/RecordForm/RecordForm";
import Table from "@/components/Table/Table";
import FilterPanel from "@components/FilterPanel/FilterPanel";
import { userFormConfig } from "@config/formConfigs";
import { useState } from "react";
import "./UsersPage.css";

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
            onClick={() => deleteRecord(row.index)}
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

  function addRecord(newRecord) {
    setUsers((data) => [newRecord, ...data]);
  }

  function updateRecord(updatedRecord) {
    setUsers((data) =>
      data.map((rec) => (rec.id === updatedRecord.id ? updatedRecord : rec))
    );
  }

  function deleteRecord(deletedRecordID) {
    setUsers((data) => data.filter((rec, index) => index !== deletedRecordID));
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
