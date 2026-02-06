import RecordForm from "@components/RecordForm/RecordForm";
import Table from "@/components/Table/Table";
import { getUserFormConfig } from "@config/formConfigs";
import { useMemo, useState } from "react";
import UserService from "@services/userService";
import { useUserStore, useRoleStore } from "@/store/dataStore";
import TopRightControls from "@components/TopRightControls/TopRightControls";
import FilterPanel from "@components/FilterPanel/FilterPanel";
import useSyncedData from "@hooks/useSyncedData";
import "./UsersPage.css";

function UsersPage({ logOut }) {
  const [creatorOpen, setCreatorOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [filters, setFilters] = useState({});

  const syncedUsers = useSyncedData("users");
  const roles = useRoleStore((state) => state.roles);
  const authUser = useUserStore((state) => state.authUser);

  const formattedUsers = useMemo(
    () =>
      syncedUsers.map((user) => {
        const displayedRole =
          user.role === "ProjectAdminDeputy" && user.deputyOf
            ? `Deputy of ${user.deputyOf}`
            : user.role;

        return {
          ...user,
          role: user.role,
          displayedRole,
        };
      }),
    [syncedUsers],
  );

  const projectAdmins = useMemo(
    () =>
      syncedUsers
        .filter((user) => user.role === "ProjectAdmin")
        .map((user) => user.username),
    [syncedUsers],
  );

  const userFormConfig = useMemo(
    () => getUserFormConfig(roles, ["", ...projectAdmins]),
    [roles, projectAdmins],
  );

  const formattedConfig = useMemo(
    () =>
      userFormConfig.fields.map((field) => {
        if (field.name === "projectAdmin") {
          return {
            ...field,
            options: field.options.slice(1),
          };
        }
        return field;
      }),
    [userFormConfig.fields],
  );

  const columns = useMemo(
    () => [
      {
        accessorKey: "username",
        header: "Username",
      },
      {
        accessorKey: "role",
        header: "Role",
        filterFn: "equals",
        cell: ({ row }) => row.original.displayedRole,
      },
      {
        accessorKey: "projectAdmin",
        header: "Project Admin",
        filterFn: "equals",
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
      <FilterPanel
        config={{ ...userFormConfig, fields: formattedConfig }}
        setFilters={setFilters}
        filters={filters}
      />
      <Table data={formattedUsers} columns={columns} filters={filters} />

      <TopRightControls onCreate={openCreator} logOut={logOut} />

      {creatorOpen && (
        <RecordForm
          user={authUser}
          setIsOpen={setCreatorOpen}
          initialData={editingRecord}
          onClose={closeCreator}
          onAdd={addRecord}
          onUpdate={updateRecord}
          config={userFormConfig}
          users={syncedUsers}
        />
      )}
    </div>
  );
}

export default UsersPage;
