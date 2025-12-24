import RecordForm from "@components/RecordForm/RecordForm";
import Table from "@/components/Table/Table";
import CreateRecordButton from "@components/CreateRecordButton/CreateRecordButton";
import { getUserFormConfig } from "@config/formConfigs";
import { useMemo, useState } from "react";
import UserService from "@services/userService";
import { useUserStore, useRoleStore } from "@store/store";
import "./UsersPage.css";

function UsersPage() {
  const [creatorOpen, setCreatorOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const users = useUserStore((state) => state.users);
  const roles = useRoleStore((state) => state.roles);
  const authUser = useUserStore((state) => state.authUser);

  const userFormConfig = useMemo(() => getUserFormConfig(roles), [roles]);

  const columns = useMemo(
    () => [
      {
        accessorKey: "username",
        header: "Username",
      },
      {
        accessorKey: "role",
        header: "Role",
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
    await UserService.createNewUser(newRecord, setError);
  }

  async function updateRecord(updatedRecord, setError) {
    await UserService.editUser(updatedRecord, setError);
  }

  async function deleteRecord(deletedRecord) {
    await UserService.deleteExistingUser(deletedRecord);
  }

  return (
    <div className="userContainer">
      <h1> Users Page</h1>
      <Table data={users} columns={columns} />

      <CreateRecordButton openCreator={openCreator} position={"absolute"} />

      {creatorOpen && (
        <RecordForm
          user={authUser}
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
