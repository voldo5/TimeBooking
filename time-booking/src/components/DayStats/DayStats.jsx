import CloseButton from "@components/CloseButton/CloseButton";
import Table from "@/components/Table/Table";
import "./DayStats.css";

function DayStats({ setIsOpen, daysRecords }) {
  const columns = [
    {
      accessorKey: "createdBy",
      header: "CreatedBy",
      size: "40",
    },
    {
      accessorKey: "effort",
      header: "Effort",
      size: "20",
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
      size: 20,
    },
  ];

  return (
    <div className="dayStatsPage">
      <div className="dayStatsContainer">
        <div>
          <h2>{daysRecords[0]?.date}</h2>
          <Table data={daysRecords} columns={columns} />
        </div>

        <CloseButton setIsOpen={setIsOpen} />
      </div>
    </div>
  );
}

export default DayStats;
