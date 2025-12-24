import CsvGenerator from "@components/CsvGenerator/CsvGenerator";
import CreateRecordButton from "@components/CreateRecordButton/CreateRecordButton";
import "./TopRightControls.css";

function TopRightControls({ onCreate, filters }) {
  return (
    <div className="topRightControls">
      <CsvGenerator size={27} position={"static"} filters={filters} />
      <CreateRecordButton func={onCreate} position={"static"} />
    </div>
  );
}

export default TopRightControls;
