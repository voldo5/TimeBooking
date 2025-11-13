import Calendar from "react-calendar";
import DayStats from "@components/DayStats/DayStats";
import { getLocalDate } from "@utils/generateDate.js";
import { roles } from "@config/roles";
import { useMemo, useState } from "react";
// import "react-calendar/dist/Calendar.css";
import "./DatePage.css";

function DatePage({ data, user }) {
  const [isOpen, setIsOpen] = useState(false);
  const [daysRecords, setDaysRecords] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);

  const records = useMemo(() => {
    if (user.role === roles.user) {
      return data.filter((record) => record.createdBy === user.username);
    }
    return data;
  }, [data, user]);

  const aggregatedData = aggregateRecordsByDate();

  function aggregateRecordsByDate() {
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
  }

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
      setDaysRecords(filteredRecords);
      setSelectedDate(date);
      setIsOpen(true);
    }
  }

  function closeDayStats() {
    setIsOpen(false);
    setSelectedDate(null);
  }

  return (
    <div className="dateContainer">
      <h1> Date Range</h1>
      <Calendar
        className="calendarContainer"
        tileClassName="calendarCell"
        tileContent={getTileContent}
        // onClickMonth={(value, event) => alert("Clicked month: ", value)}
        onClickDay={openDayStats}
        value={selectedDate}
        maxDetail="month"
        minDetail="year"
      />
      {isOpen && (
        <DayStats setIsOpen={closeDayStats} daysRecords={daysRecords} />
      )}
    </div>
  );
}

export default DatePage;
