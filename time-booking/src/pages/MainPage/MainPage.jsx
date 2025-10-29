import RecordForm from "@components/RecordForm/RecordForm";
import BookingTable from "@components/BookingTable/BookingTable";
import { useState } from "react";
import { generateRecords } from "@utils/generateRecords";
import "./MainPage.css";

function MainPage() {
  const [data, setData] = useState(generateRecords(50, "Admin"));
  const [creatorOpen, setCreatorOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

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
    setData((data) => [...data, newRecord]);
  }

  function updateRecord(updatedRecord) {
    setData((data) =>
      data.map((rec) =>
        rec.comment === updatedRecord.comment ? updatedRecord : rec
      )
    );
  }

  return (
    <div className="mainConatiner">
      <h1>Main Page</h1>
      <BookingTable
        data={data}
        setData={setData}
        openEditor={openEditorWithRecord}
      />
      <button onClick={openCreator} className="recordFormButton">
        +
      </button>
      {creatorOpen && (
        <RecordForm
          isOpen={creatorOpen}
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
