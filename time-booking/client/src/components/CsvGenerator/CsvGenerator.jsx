import FileIcon from "@/assets/FileIcon";
import { CSVLink } from "react-csv";
import { useRecordStore } from "@/store/dataStore";
import { useConfirmStore, useAlertStore } from "@/store/modalWindowStore";
import { useMemo, useRef } from "react";
import "./CsvGenerator.css";


//KD:the same about using css modules
//add title to button 
//Because you do not use Typescript - iit can be good idea to use prop-typess (npm install prop-types)
//to describe types of Props

function CsvGenerator({ size = 27, position = "static", filters }) {
  const data = useRecordStore((state) => state.records);
  const openConfirm = useConfirmStore((state) => state.open);
  const addAlert = useAlertStore((state) => state.addAlert);
  const csvRef = useRef(null);

  function handleClick(event) {
    event.preventDefault();
    openConfirm(
      "Download CSV file?",
      `Name of the file will look like "${fileName}"`,
      () => {
        try {
          if (csvRef.current && csvRef.current.link) {
            csvRef.current.link.click();
            addAlert(`CSV file downloaded`, `${fileName}`, "success");
          }
        } catch (e) {
          addAlert("Failed to download CSV file", e.message, "error");
        }
      },
    );
  }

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
    <>
      <CSVLink
        data={filteredData}
        filename={fileName}
        ref={csvRef}
        style={{ display: "none" }}
      />

      <button
        onClick={handleClick}
        className="csvGeneratorButton"
        style={{
          position: position,
          cursor: !hasData ? "not-allowed " : "pointer",
          opacity: !hasData ? 0.5 : 1,
        }}
        disabled={!hasData}
      >
        <FileIcon className="csvIcon" size={size} />
      </button>
    </>
  );
}

export default CsvGenerator;
