import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  getFilteredRowModel,
} from "@tanstack/react-table";
import { useState, useMemo } from "react";
import TopArrowIcon from "@assets/TopArrowIcon";
import BottomArrowIcon from "@assets/BottomArrowIcon";
import "./BookingTable.css";

function BookingTable({ data, setData, openEditor, filters }) {
  function deleteRecord(deletedRecordID) {
    setData((data) => data.filter((rec, index) => index !== deletedRecordID));
  }

  const [sorting, setSorting] = useState([]);

  const columns = [
    {
      accessorKey: "date",
      header: "Date",
      size: 100,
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
            onClick={() => openEditor(row.original)}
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

  const columnFilters = useMemo(
    () => [
      { id: "project", value: filters.project || "" },
      { id: "task", value: filters.task || "" },
      { id: "effort", value: filters.effort || "" },
      { id: "comment", value: filters.comment || "" },
      { id: "createdBy", value: filters.createdBy || "" },
      { id: "date", value: filters.date || "" },
    ],
    [
      filters.project,
      filters.task,
      filters.effort,
      filters.comment,
      filters.createdBy,
      filters.date,
    ]
  );

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnFilters,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    debugTable: false,
  });

  return (
    <div className="tableContainer">
      <table className="table">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                const canSort = header.column.getCanSort();
                const sortDirection = header.column.getIsSorted();

                return (
                  <th
                    key={header.id}
                    style={{ minWidth: header.column.columnDef.size || "auto" }}
                    onClick={
                      canSort
                        ? header.column.getToggleSortingHandler()
                        : undefined
                    }
                  >
                    <span className="titleContainer">
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                      {canSort &&
                        (sortDirection === "asc" ? (
                          <TopArrowIcon className="sortIndicator" />
                        ) : sortDirection === "desc" ? (
                          <BottomArrowIcon className="sortIndicator" />
                        ) : (
                          ""
                        ))}
                    </span>
                  </th>
                );
              })}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => {
                return (
                  <td key={cell.id}>
                    {flexRender(
                      cell.column.columnDef.cell ??
                        cell.column.columnDef.accessorKey,
                      cell.getContext()
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BookingTable;
