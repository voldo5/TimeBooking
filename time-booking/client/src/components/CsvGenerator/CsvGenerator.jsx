import FileIcon from "@/assets/FileIcon";
import { CSVLink } from "react-csv";
import { useRecordStore } from "@store/store";
import { useMemo } from "react";
import "./CsvGenerator.css";

function CsvGenerator({ size = 30, position = "static", filters }) {
  const data = useRecordStore((state) => state.records);

  const filteredData = useMemo(() => {
    return data.filter((record) => {
      for (const [key, value] of Object.entries(filters)) {
        if (!value || value === "") continue;

        if (key === "fromDate") {
          if (record.date < value) return false;
          continue;
        }

        if (key === "toDate") {
          if (record.date > value) return false;
          continue;
        }

        if (record[key] !== value) return false;
      }
      return true;
    });
  }, [data, filters]);

  const fileName = useMemo(() => {
    const activeFilters = Object.entries(filters)
      .filter(([_, value]) => value && value !== "")
      .map(([key, value]) => `${key}:${value}`)
      .join("_");

    const filterPart = activeFilters || "all";
    return `records_${filterPart}.csv`;
  }, [filters]);

  const hasData = filteredData.length > 0;

  return (
    <CSVLink
      data={filteredData}
      filename={fileName}
      target="_blank"
      className={"csvGeneratorButton"}
      style={{
        position: `${position}`,
        cursor: !hasData ? "not-allowed " : "pointer",
      }}
      onClick={(e) => {
        if (!hasData) {
          e.preventDefault();
          alert("There are no records");
        }
      }}
    >
      <FileIcon className="csvIcon" size={size} />
    </CSVLink>
  );
}

export default CsvGenerator;
