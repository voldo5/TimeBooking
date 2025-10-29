import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
} from "@tanstack/react-table";
import { useState } from "react";
import "./BookingTable.css";

function BookingTable({ data, setData, openEditor }) {
  function deleteRecord(deletedRecord) {
    setData((data) => data.filter((rec, index) => index !== deletedRecord));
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
    },
    {
      accessorKey: "comment",
      header: "Comment",
    },
    {
      accessorKey: "createdBy",
      header: "CreatedBy",
    },
    {
      id: "command",
      header: "Command",
      cell: ({ row }) => (
        <div className="recButtons">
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

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    debugTable: false,
  });

  return (
    <div className="table-container">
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
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                    {canSort && (
                      <span className="sort-indicator">
                        {sortDirection === "asc"
                          ? "🔼"
                          : sortDirection === "desc"
                          ? "🔽"
                          : ""}
                      </span>
                    )}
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
                if (
                  cell.column.columnDef.meta?.hideOnMobile &&
                  window.innerWidth < 600
                ) {
                  return null;
                }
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
