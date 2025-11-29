import Calendar from "react-calendar";
import DayStats from "@components/DayStats/DayStats";
import { getLocalDate } from "@utils/generateDate.js";
import RecordForm from "@components/RecordForm/RecordForm";
import { recordFormConfig } from "@config/formConfigs";
// import { roles } from "@config/roles";
import { useMemo, useState } from "react";
// import "react-calendar/dist/Calendar.css";
import "./DatePage.css";

const BaseUrl = "http://localhost:5000/server";

function DatePage({ data, setData, user }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [creatorOpen, setCreatorOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [config, setConfig] = useState(recordFormConfig);

  const records = useMemo(() => {
    if (user.role === "User") {
      return data.filter((record) => record.createdBy === user.username);
    }
    return data;
  }, [data, user]);

  const daysRecords = useMemo(() => {
    if (!selectedDate) {
      return [];
    }
    const dateKey = getLocalDate(selectedDate);
    return records.filter((record) => dateKey === record.date);
  }, [selectedDate, records]);

  const aggregatedData = useMemo(() => {
    const aggregated = {};

    records.forEach((record) => {
      const date = new Date(record.date);
      const dateKey = getLocalDate(date);

      if (!aggregated[dateKey]) {
        aggregated[dateKey] = {
          count: 0,
          totalEffort: 0,
        };
      }

      aggregated[dateKey].count++;
      aggregated[dateKey].totalEffort += Number(record.effort);
    });

    return aggregated;
  }, [records]);

  const getTileContent = ({ date, view }) => {
    if (view !== "month") {
      return null;
    }
    const dateKey = getLocalDate(date);
    const dayData = aggregatedData[dateKey];

    if (!dayData) return null;

    return (
      <div className="day-info">
        <span>Records: {dayData.count} </span>
        <span>Efforts: {dayData.totalEffort}h</span>
      </div>
    );
  };

  function openDayStats(date) {
    const dateKey = getLocalDate(date);
    const filteredRecords = records.filter((record) => dateKey === record.date);

    if (filteredRecords.length > 0) {
      setSelectedDate(date);
      setConfig((prevConfig) => ({
        ...prevConfig,
        fields: prevConfig.fields.map((field, index) =>
          index === 0 ? { ...field, defaultValue: dateKey } : field
        ),
      }));
      setIsOpen(true);
    }
  }

  function closeDayStats() {
    setIsOpen(false);
    setSelectedDate(null);
  }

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
    try {
      const response = await fetch(`${BaseUrl}/record`, {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify(newRecord),
      });
      if (!response.ok) {
        console.log({ message: "User not added" });
        setError("User not added");
        return;
      }

      setData((data) => [newRecord, ...data]);
    } catch (e) {
      console.log({ error: e.message });
    }
  }

  async function updateRecord(updatedRecord, setError) {
    try {
      const response = await fetch(`${BaseUrl}/record/${updatedRecord.id}`, {
        method: "PUT",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify(updatedRecord),
      });
      if (!response.ok) {
        console.log({ message: "User not updated" });
        setError("User not updated");
        return;
      }
      setData((data) =>
        data.map((rec) => (rec.id === updatedRecord.id ? updatedRecord : rec))
      );
    } catch (e) {
      console.log({ error: e.message });
    }
  }

  async function deleteRecord(deletedRecordID) {
    try {
      const response = await fetch(`${BaseUrl}/record/${deletedRecordID}`, {
        method: "DELETE",
        headers: { "Content-type": "application/json" },
      });
      if (!response.ok) {
        console.log({ message: "User not deleted" });
        return;
      }
      setData((data) => data.filter((rec) => rec.id !== deletedRecordID));
    } catch (e) {
      console.log({ error: e.message });
    }
  }

  return (
    <div className="dateContainer">
      <h1> Date Range</h1>
      <Calendar
        className="calendarContainer"
        tileClassName="calendarCell"
        tileContent={getTileContent}
        onClickDay={openDayStats}
        value={selectedDate}
        maxDetail="month"
        minDetail="year"
      />
      {isOpen && (
        <DayStats
          setIsOpen={closeDayStats}
          daysRecords={daysRecords}
          openEditorWithRecord={openEditorWithRecord}
          deleteRecord={deleteRecord}
          openCreator={openCreator}
        />
      )}
      {creatorOpen && (
        <RecordForm
          user={user}
          setIsOpen={setCreatorOpen}
          initialData={editingRecord}
          onClose={closeCreator}
          onAdd={addRecord}
          onUpdate={updateRecord}
          config={config}
        />
      )}
    </div>
  );
}

export default DatePage;
