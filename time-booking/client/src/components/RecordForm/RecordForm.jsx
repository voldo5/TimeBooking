import { useState, useEffect, useRef } from "react";
import CloseButton from "@components/CloseButton/CloseButton";
import "./RecordForm.css";

//KD: I see that addREcord/updateRecord are the same in MainPage and DatePage and very similar in ProjectTasksPage 
// may be they could be moved to custom hook ?

function RecordForm({
  user,
  setIsOpen,
  initialData,
  onClose,
  onAdd,
  onUpdate,
  config,
}) {
  const [formValues, setFromValues] = useState(() => {
    const initial = {};
    config.fields.forEach((field) => {
      initial[field.name] = initialData?.[field.name] ?? field.defaultValue;
    });

    return initial;
  });
  const [error, setError] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState({});

  const dropdownRefs = useRef({});

  useEffect(() => {
    const handleClickOutside = (event) => {
      Object.keys(dropdownOpen).forEach((fieldName) => {
        if (
          dropdownOpen[fieldName] &&
          dropdownRefs.current[fieldName] &&
          !dropdownRefs.current[fieldName].contains(event.target)
        ) {
          setDropdownOpen((prev) => ({
            ...prev,
            [fieldName]: false,
          }));
        }
      });
    };

    if (Object.values(dropdownOpen).some((isOpen) => isOpen)) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen]);

  function toggleDropdown(name) {
    setDropdownOpen((prev) => ({ ...prev, [name]: !prev[name] }));
  }

  function selectOption(fieldName, value) {
    const currentValue = formValues[fieldName] || [];
    const isArray = Array.isArray(currentValue);

    if (isArray) {
      const newValue = currentValue.includes(value)
        ? currentValue.filter((item) => item !== value)
        : [...currentValue, value];
      handleChange(fieldName, newValue);
    } else {
      handleChange(fieldName, value);
    }

    if (!Array.isArray(formValues[fieldName])) {
      setDropdownOpen((prev) => ({ ...prev, [fieldName]: false }));
    }
  }

  function handleChange(fieldName, value) {
    setFromValues((prev) => ({
      ...prev,
      [fieldName]: value,
    }));
  }

  function getDisplayValue(fieldName) {
    const value = formValues[fieldName];
    if (Array.isArray(value) && value.length > 0) {
      return value.join(", ");
    }
    return "";
  }

  function isOptionSelected(fieldName, option) {
    const value = formValues[fieldName];
    return value.includes(option);
  }

  function renderField(field) {
    switch (field.type) {
      case "date":
      case "number":
      case "text": {
        return (
          <input
            type={field.type}
            value={formValues[field.name]}
            onChange={(e) => handleChange(field.name, e.target.value)}
          />
        );
      }
      case "checkbox": {
        const isChecked = formValues[field.name] || false;
        return (
          <label className="checkbox">
            <input
              type={field.type}
              checked={isChecked}
              onChange={(e) => handleChange(field.name, e.target.checked)}
            />
            <span className="checkbox-mark"></span>
          </label>
        );
      }
      case "select": { //KD:it is hard to read - better to move to separate component and add title to button
        const disableInputForPage =
          config?.page === "Users" ||
          config?.page === "Projects/Tasks" ||
          (user.role === "User" &&
            config?.page === "Main" &&
            field?.name === "project");

        const disableButton =
          initialData &&
          config?.page === "Projects/Tasks" &&
          field.name === "type";

        return (
          <div
            className="selectInputContainer"
            ref={(element) => (dropdownRefs.current[field.name] = element)}
          >
            <input
              type="text"
              value={formValues[field.name]}
              onChange={(e) => handleChange(field.name, e.target.value)}
              disabled={disableInputForPage}
            />
            <button
              type="button"
              className="selectToggleButton"
              onClick={() => toggleDropdown(field.name)}
              disabled={disableButton}
            >
              ▾
            </button>

            {dropdownOpen[field.name] && field.options.length > 0 && (
              <ul className="selectDropdown">
                {field.options.map((option, index) => (
                  <li
                    key={index}
                    onClick={() => selectOption(field.name, option)}
                  >
                    {option}
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      }

      case "multiSelect": { //KD:the same
        return ( 
          <div
            className="selectInputContainer"
            ref={(element) => (dropdownRefs.current[field.name] = element)}
          >
            <input
              type="text"
              value={getDisplayValue(field.name)}
              readOnly
              disabled={true}
            />
            <button
              type="button"
              className="selectToggleButton"
              onClick={() => toggleDropdown(field.name)}
            >
              ▾
            </button>

            {dropdownOpen[field.name] && (
              <ul className="selectDropdown">
                {field.options.map((option, index) => (
                  <li
                    key={index}
                    className={
                      isOptionSelected(field.name, option) ? "activeOption" : ""
                    }
                    onClick={() => selectOption(field.name, option)}
                  >
                    {option}
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      }

      case "textarea": {
        return (
          <textarea
            value={formValues[field.name]}
            onChange={(e) => handleChange(field.name, e.target.value)}
          />
        );
      }

      default:
        return null;
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    function validateForm() {
      for (const field of config.fields) {
        if (initialData && field.name === "password") {
          continue;
        }

        if (!field.required) {
          continue;
        }

        if (!formValues[field.name]) {
          return `${field.label} is required!`;
        }

        if (field.type === "number" && Number(formValues[field.name]) < 0) {
          return `${field.label} must be more than 0!`;
        }
      }
      return null;
    }

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    let record;

    if (config.page === "Main") {
      record = {
        id: initialData?.id || "",
        createdBy: initialData?.createdBy || user.username,
        ...formValues,
      };
    } else if (config.page === "Users" || config.page === "Projects/Tasks") {
      record = {
        id: initialData?.id || "",
        ...formValues,
      };
    } else if (config.page === "Sidebar") {
      record = { id: user?.id || "", ...formValues };
    } else {
      record = { ...formValues };
    }

    if (initialData) {
      onUpdate(record, setError);
    } else {
      onAdd(record, setError);
    }

    setIsOpen(false);
    onClose();
  }

  return (
    <div className="recordFormPage">
      <div className="recordFormContainer">
        <h2>{initialData ? config?.title?.edit : config?.title?.create}</h2>

        <form onSubmit={handleSubmit}>
          {config.fields.map((field) => { //KD: it is better to move to separate component FormField
            if (
              field.name === "deputyOf" &&
              formValues.role !== "ProjectAdminDeputy"
            ) {
              return null;
            }
            if (
              field.name === "projectAdmins" &&
              formValues.role !== "User" &&
              config.page === "Users"
            ) {
              return null;
            }

            return (
              <div key={field.name}>
                <label>
                  {field.required && "*"}
                  {field.label}:
                </label>
                {renderField(field)}
              </div>
            );
          })}
          {error && <div style={{ color: "red" }}>{error}</div>}
          <input type="submit" value="Submit" />
        </form>

        <CloseButton setIsOpen={setIsOpen} />
      </div>
    </div>
  );
}

export default RecordForm;
