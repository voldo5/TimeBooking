import { useUserStore } from "@store/dataStore";
import "./FilterPanel.css";

function FilterPanel({ config, setFilters, filters }) {
  const authUser = useUserStore((state) => state.authUser);

  const handleChange = (fieldName, value) => {
    setFilters((prev) => {
      const updatedFilters = { ...prev, [fieldName]: value };
      if (value === "") {
        delete updatedFilters[fieldName];
      }
      return updatedFilters;
    });
  };

  const renderFilter = (field) => {
    const value = filters[field.name] || "";
    const commonProps = {
      value,
      onChange: (e) => handleChange(field.name, e.target.value),
      style: { color: value ? "black" : "rgba(0, 0, 0, 0.6)" },
    };

    switch (field.type) {
      case "date": {
        return ( //KD: it is better to move to separate component
          <div className="dateRange" key={field.name}>
            <input
              type="date"
              {...commonProps}
              placeholder="From"
              name={`from${field.label}`}
              value={filters[`from${field.label}`] || ""}
              onChange={(e) =>
                handleChange(`from${field.label}`, e.target.value)
              }
            />
            <input
              type="date"
              {...commonProps}
              placeholder="To"
              name={`to${field.label}`}
              value={filters[`to${field.label}`] || ""}
              onChange={(e) => handleChange(`to${field.label}`, e.target.value)}
            />
          </div>
        );
      }
      
      case "multiSelect":
      case "select": { //KD:te same
        const placeholder = `All ${field.label}s`;
        return (
          <select {...commonProps} key={field.name}>
            <option value="">{placeholder}</option>
            {field.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        );
      }
      case "text": {
        return (
          <input
            type="text"
            {...commonProps}
            key={field.name}
            placeholder={field.label}
          />
        );
      }
      default:
        return null;
    }
  };

  const resetFilters = () => {
    setFilters({});
  };

  return (
    <div className="filterPanel">
      {config.fields
        .filter((field) => field?.filter) //KD: it is better to move to useMemo in MainPage/ProjectTasksPage/UsersPage
        .map((field) => renderFilter(field))}

      {config.page === "Main" && (
        <input
          type="text"
          placeholder="Created By"
          value={ //KD:it is better to move outside the render
            authUser.role === "User"
              ? authUser.username
              : filters.createdBy || ""
          }
          onChange={(e) => handleChange("createdBy", e.target.value)}
          disabled={authUser.role === "User" ? true : false}
          style={{ color: filters.createdBy ? "black" : "rgba(0, 0, 0, 0.6)" }}
        />
      )}

      <span onClick={resetFilters} className="resetButton">
        X
      </span>
    </div>
  );
}
export default FilterPanel;
