import CsvGenerator from "@components/CsvGenerator/CsvGenerator";
import CreateRecordButton from "@components/CreateRecordButton/CreateRecordButton";
import ExitButton from "@components/ExitButton/ExitButton";
import "./TopRightControls.css";

function TopRightControls({ onCreate, logOut, filters }) {
  return (
    <div className="topRightControls">
      {logOut && <ExitButton func={logOut} position={"static"} />}
      {filters && (
        <CsvGenerator size={27} position={"static"} filters={filters} />
      )}
      {onCreate && <CreateRecordButton func={onCreate} position={"static"} />}
    </div>
  );
}

export default TopRightControls;
