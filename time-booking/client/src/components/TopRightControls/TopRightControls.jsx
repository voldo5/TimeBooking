import CsvGenerator from "@components/CsvGenerator/CsvGenerator";
import CreateRecordButton from "@components/CreateRecordButton/CreateRecordButton";
import ExitButton from "@components/ExitButton/ExitButton";
import "./TopRightControls.css";

//KD: Because you do not use Typescript - it can be good idea to use prop-typess (npm install prop-types)
//to describe types of Props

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
