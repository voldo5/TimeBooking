import Calendar from "react-calendar";
import DayStats from "@components/DayStats/DayStats";
import { getLocalDate } from "@utils/generateDate.js";
import RecordForm from "@components/RecordForm/RecordForm";
import { getRecordFormConfig } from "@config/formConfigs";
import { useMemo, useState } from "react";
import RecordService from "@services/recordService";
import ProjectService from "@services/projectService";
import TaskService from "@services/taskService";
import {
  useUserStore,
  useRecordStore,
  useProjectStore,
  useTaskStore,
} from "@/store/dataStore";
import TopRightControls from "@components/TopRightControls/TopRightControls";
import "./DatePage.css";

function DatePage({ logOut }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [creatorOpen, setCreatorOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

  const authUser = useUserStore((state) => state.authUser);
  const data = useRecordStore((state) => state.records);

  const projects = useProjectStore((state) => state.projects);
  const tasks = useTaskStore((state) => state.tasks);

  const enabledRecordFormConfig = useMemo(() => {
    const enabledProjectNames = projects
      .filter((project) => !project.disabled)
      .map((project) => project.name);

    return getRecordFormConfig(enabledProjectNames, tasks, selectedDate);
  }, [projects, tasks, selectedDate]);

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
    if (newRecord.project && !projects.includes(newRecord.project)) {
      await ProjectService.createProject(
        { name: newRecord.project },
        setError,
        true,
      );
    }
    if (newRecord.task && !tasks.includes(newRecord.task)) {
      await TaskService.createTask({ name: newRecord.task }, setError);
    }

    await RecordService.createNewRecord(newRecord, setError);
  }

  async function updateRecord(updatedRecord, setError) {
    if (updatedRecord.project && !projects.includes(updatedRecord.project)) {
      await ProjectService.createProject(
        { name: updatedRecord.project },
        setError,
        true,
      );
    }
    if (updatedRecord.task && !tasks.includes(updatedRecord.task)) {
      await TaskService.createTask({ name: updatedRecord.task }, setError);
    }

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
          config={enabledRecordFormConfig}
        />
      )}

      <TopRightControls logOut={logOut} />
    </div>
  );
}

export default DatePage;
