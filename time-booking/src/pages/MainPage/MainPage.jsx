import RecordForm from "@components/RecordForm/RecordForm";
import BookingTable from "@components/BookingTable/BookingTable";
import FilterPanel from "@components/FilterPanel/FilterPanel";
import { useState } from "react";
import "./MainPage.css";

function MainPage({ username, data, setData }) {
  const [creatorOpen, setCreatorOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [filters, setFilters] = useState({});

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

  function addRecord(newRecord) {
    setData((data) => [newRecord, ...data]);
  }

  function updateRecord(updatedRecord) {
    setData((data) =>
      data.map((rec) =>
        rec.bookingId === updatedRecord.bookingId ? updatedRecord : rec
      )
    );
  }

  return (
    <div className="mainContainer">
      <h1>Main Page</h1>
      <FilterPanel filters={filters} setFilters={setFilters} />
      <BookingTable
        data={data}
        setData={setData}
        openEditor={openEditorWithRecord}
        filters={filters}
      />
      <button onClick={openCreator} className="recordFormButton">
        +
      </button>
      {creatorOpen && (
        <RecordForm
          isOpen={creatorOpen}
          username={username}
          setIsOpen={setCreatorOpen}
          initialData={editingRecord}
          onClose={closeCreator}
          onAdd={addRecord}
          onUpdate={updateRecord}
        />
      )}
    </div>
  );
}

export default MainPage;
