import CloseButton from "@components/CloseButton/CloseButton";
import Table from "@/components/Table/Table";
import CreateRecordButton from "@components/CreateRecordButton/CreateRecordButton";
import { useMemo } from "react";

import "./DayStats.css";

//KD: the same about using css modules
//the same about using prop-types to describe types of Props

function DayStats({
  setIsOpen,
  daysRecords,
  openEditorWithRecord,
  selectedDate,
  deleteRecord,
  openCreator,
}) {
  const columns = useMemo(
    () => [
      {
        accessorKey: "createdBy",
        header: "CreatedBy",
        size: 100,
      },
      {
        accessorKey: "effort",
        header: "Effort",
        size: 20,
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
        accessorKey: "comment",
        header: "Comment",
        size: 300,
      },
      {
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
    [deleteRecord, openEditorWithRecord],
  );

  return (
    <div className="dayStatsPage">
      <div className="dayStatsContainer">
        <div className="dayStatsHeader">
          <h2>{selectedDate}</h2>
          <CreateRecordButton func={openCreator} position={"static"} />
        </div>
        <Table data={daysRecords} columns={columns} />

        <CloseButton setIsOpen={setIsOpen} />
      </div>
    </div>
  );
}

export default DayStats;
