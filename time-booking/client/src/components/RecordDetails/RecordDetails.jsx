import CloseButton from "@components/CloseButton/CloseButton";

import "./RecordDetails.css";

function RecordDetails({ record, setIsOpen }) {
  return (
    <div className="recordDetails">
      <div className="recordDetailsContainer">
        <h2>Record Details</h2>
        <ul>
          {Object.entries(record) //KD:it is better to move outside the render
            .filter(([key]) => !key.endsWith("Id") && key !== "displayedRole")
            .map((cell, key) => { //KD: it is better to move to small Cell component
              if (cell[0] === "projectAdmins") {
                cell[1] = cell[1].join(", ");
              }
              return (
                <li key={key} className="descriptionListItem">
                  <h4>{cell[0]}:</h4> <p>{`${cell[1]}`}</p>
                </li>
              );
            })}
        </ul>
        <CloseButton setIsOpen={setIsOpen} />
      </div>
    </div>
  );
}

export default RecordDetails;
