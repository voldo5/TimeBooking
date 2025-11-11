import RecordForm from "@components/RecordForm/RecordForm";
import Table from "@/components/Table/Table";
import FilterPanel from "@components/FilterPanel/FilterPanel";
import { taskNames, projectNames } from "@config/dataForRecords";
import { getTodayDateString } from "@utils/generateDate";
import { useState } from "react";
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
            onClick={() => deleteRecord(row.index)}
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  const recordFormConfig = {
    fields: [
      {
        name: "date",
        label: "Date",
        type: "date",
        required: true,
        defaultValue: getTodayDateString(),
      },
      {
        name: "project",
        label: "Project",
        type: "select",
        options: projectNames,
        required: true,
        defaultValue: projectNames[0],
      },
      {
        name: "task",
        label: "Task",
        type: "select",
        options: taskNames,
        required: true,
        defaultValue: taskNames[0],
      },
      {
        name: "effort",
        label: "Effort",
        type: "number",
        required: true,
        defaultValue: 0,
      },
      {
        name: "comment",
        label: "Comment",
        type: "textarea",
        required: false,
        defaultValue: "",
      },
    ],
    title: {
      create: "Create a new record",
      edit: "Edit record",
    },
  };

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
    setData((data) => [newRecord, ...data]);
  }

  function updateRecord(updatedRecord) {
    setData((data) =>
      data.map((rec) =>
        rec.recordId === updatedRecord.recordId ? updatedRecord : rec
      )
    );
  }

  function deleteRecord(deletedRecordID) {
    setData((data) => data.filter((rec, index) => index !== deletedRecordID));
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
          isOpen={creatorOpen}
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
