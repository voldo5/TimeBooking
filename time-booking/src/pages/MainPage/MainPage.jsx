import BookingCreator from "@components/BookingCreator/BookingCreator";
import { useState } from "react";

import "./MainPage.css";

function MainPage() {
  const [creatorOpen, setCreatorOpen] = useState(false);

  return (
    <div>
      <h1>Main Page</h1>
      <button
        onClick={() => setCreatorOpen(true)}
        className="bookingCreatorButton"
      >
        +
      </button>
      {creatorOpen && (
        <BookingCreator isOpen={creatorOpen} setIsOpen={setCreatorOpen} />
      )}
    </div>
  );
}

export default MainPage;
