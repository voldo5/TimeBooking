import Calendar from "react-calendar";
import DayStats from "@components/DayStats/DayStats";
import { getLocalDate } from "@utils/generateDate.js";
import RecordForm from "@components/RecordForm/RecordForm";
import { recordFormConfig } from "@config/formConfigs";
// import { roles } from "@config/roles";
import { useMemo, useState } from "react";
import RecordService from "@services/recordService";
import { useUserStore, useRecordStore } from "@store/store";
import "./DatePage.css";

function DatePage() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [creatorOpen, setCreatorOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [config, setConfig] = useState(recordFormConfig);

  const authUser = useUserStore((state) => state.authUser);
  const data = useRecordStore((state) => state.records);

  const records = useMemo(() => {
    if (authUser.role === "User") {
      return data.filter((record) => record.createdBy === authUser.username);
    }
    return data;
  }, [data, authUser]);

  const daysRecords = useMemo(() => {
    if (!selectedDate) {
      return [];
    }

    return records.filter((record) => selectedDate === record.date);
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

    setConfig((prevConfig) => ({
      ...prevConfig,
      fields: prevConfig.fields.map((field) => {
        return field.name === "date"
          ? { ...field, defaultValue: dateKey }
          : field;
      }),
    }));

    setSelectedDate(dateKey);
    setIsOpen(true);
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
    await RecordService.createNewRecord(newRecord, setError);
  }

  async function updateRecord(updatedRecord, setError) {
    await RecordService.editRecord(updatedRecord, setError);
  }

  async function deleteRecord(deletedRecord) {
    await RecordService.deleteExistingRecord(deletedRecord);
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
          selectedDate={selectedDate}
          openEditorWithRecord={openEditorWithRecord}
          deleteRecord={deleteRecord}
          openCreator={openCreator}
        />
      )}
      {creatorOpen && (
        <RecordForm
          user={authUser}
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
