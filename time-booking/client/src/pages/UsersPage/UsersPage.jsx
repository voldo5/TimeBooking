import RecordForm from "@components/RecordForm/RecordForm";
import Table from "@/components/Table/Table";
import { getUserFormConfig } from "@config/formConfigs";
import { useMemo, useState } from "react";
import UserService from "@services/userService";
import { useUserStore, useRoleStore } from "@/store/dataStore";
import TopRightControls from "@components/TopRightControls/TopRightControls";
import FilterPanel from "@components/FilterPanel/FilterPanel";
import useSyncedData from "@hooks/useSyncedData";
import { useAlertStore } from "@/store/modalWindowStore";
import "./UsersPage.css";

function UsersPage({ logOut }) {
  const [creatorOpen, setCreatorOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [filters, setFilters] = useState({});

  const syncedUsers = useSyncedData("users");
  const syncedRecords = useSyncedData("records");
  const roles = useRoleStore((state) => state.roles);
  const authUser = useUserStore((state) => state.authUser);

  const addAlert = useAlertStore((state) => state.addAlert);

  const formattedUsers = useMemo(
    () =>
      syncedUsers.map((user) => {
        const displayedRole =
          user.role === "ProjectAdminDeputy" && user.deputyOf
            ? `Deputy of ${user.deputyOf}`
            : user.role;

        const projectsArr = user.projects
          .map((project) => project.name)
          .join(", ");

        return {
          ...user,
          role: user.role,
          projects: projectsArr,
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
    () => getUserFormConfig(roles, [...projectAdmins]),
    [roles, projectAdmins],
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
        accessorKey: "projectAdmins",
        header: "Project Admins",

        filterFn: (row, id, value) => {
          const admins = row.getValue(id) || [];
          return admins.includes(value);
        },
        cell: ({ row }) => {
          const admins = row.original.projectAdmins || [];
          return admins.join(", ") || "";
        },
      },
      {
        //KD: it is better to create CellAction component and it looks like it can be common for MainPage too ?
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
    await UserService.createNewUser(newRecord, setError);
  }

  async function updateRecord(updatedRecord, setError) {
    await UserService.editUser(updatedRecord, setError);
  }

  async function deleteRecord(deletedRecord) {
    const userRecords = syncedRecords.filter((record) => {
      return record.createdById === deletedRecord.id;
    });
    if (deletedRecord.id === authUser.id) {
      addAlert(
        "User not deleted",
        `You cannot delete your own account`,
        "error",
      );
    } else if (userRecords.length >= 1) {
      addAlert(
        "User not deleted",
        `This user has ${userRecords.length} record(s). Delete records first.`,
        "error",
      );
    } else {
      await UserService.deleteExistingUser(deletedRecord);
    }
  }

  return (
    <div className="userContainer">
      <h1> Users Page</h1>
      <FilterPanel
        config={userFormConfig}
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
