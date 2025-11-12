import { useState } from "react";
import CloseButton from "@components/CloseButton/CloseButton";
import { generateID } from "@utils/generateId";
import "./RecordForm.css";

function RecordForm({
  user,
  setIsOpen,
  initialData,
  onClose,
  onAdd,
  onUpdate,
  config,
  users,
}) {
  const recordId = initialData?.recordId || generateID();

  const [formValues, setFromValues] = useState(() => {
    const initial = {};
    config.fields.forEach((field) => {
      if (field.name === "comment" && !initialData?.[field.name]) {
        initial[field.name] = `comment to booking ${recordId}`;
      } else {
        initial[field.name] = initialData?.[field.name] ?? field.defaultValue;
      }
    });

    return initial;
  });
  const [error, setError] = useState("");

  function handleChange(fieldName, value) {
    setFromValues((prev) => ({
      ...prev,
      [fieldName]: value,
    }));
  }

  function renderField(field) {
    if (
      field.type === "date" ||
      field.type === "number" ||
      field.type === "text"
    ) {
      return (
        <input
          type={field.type}
          value={formValues[field.name]}
          onChange={(e) => handleChange(field.name, e.target.value)}
        />
      );
    } else if (field.type === "select") {
      return (
        <select
          value={formValues[field.name]}
          onChange={(e) => handleChange(field.name, e.target.value)}
        >
          {field.options.map((option, index) => (
            <option value={option} key={index}>
              {option}
            </option>
          ))}
        </select>
      );
    } else if (field.type === "textarea") {
      return (
        <textarea
          value={formValues[field.name]}
          onChange={(e) => handleChange(field.name, e.target.value)}
        />
      );
    }

    return null;
  }

  function handleSubmit(e) {
    e.preventDefault();

    function validateForm() {
      for (const field of config.fields) {
        if (field.required && !formValues[field.name]) {
          return `${field.label} is required!`;
        } else if (
          field.required &&
          field.type === "number" &&
          !Number(formValues[field.name]) > 0
        ) {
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

    config.page === "Main"
      ? (record = {
          ...formValues,
          createdBy: user.username,
          recordId: initialData?.recordId || recordId,
        })
      : (record = {
          id: initialData?.id || Math.max(...users.map((user) => user.id)) + 1,
          ...formValues,
        });

    if (initialData) {
      onUpdate(record);
    } else {
      onAdd(record);
    }

    setIsOpen(false);
    onClose();
  }

  return (
    <div className="recordFormPage">
      <div className="recordFormContainer">
        <h2>{initialData ? config.title.edit : config.title.create}</h2>

        <form onSubmit={handleSubmit}>
          {config.fields.map((field) => (
            <div key={field.name}>
              <label>
                {field.required && "*"}
                {field.label}:
              </label>
              {renderField(field)}
            </div>
          ))}

          {error && <div style={{ color: "red" }}>{error}</div>}
          <input type="submit" value="Submit" />
        </form>

        <CloseButton setIsOpen={setIsOpen} />
      </div>
    </div>
  );
}

export default RecordForm;
