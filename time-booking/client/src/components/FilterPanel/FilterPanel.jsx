import { useProjectStore, useTaskStore } from "@store/store";
import "./FilterPanel.css";

function FilterPanel({ filters, setFilters, user }) {
  const projectNames = useProjectStore((state) => state.projects).map(
    (project) => project.name,
  );
  const taskNames = useTaskStore((state) => state.tasks);

  return (
    <div className="filterPanel">
      <input
        type="date"
        value={filters.fromDate || ""}
        onChange={(e) =>
          setFilters((filters) => ({ ...filters, fromDate: e.target.value }))
        }
        style={{ color: filters.date ? "black" : "rgba(0, 0, 0, 0.6)" }}
      />
      <input
        type="date"
        value={filters.toDate || ""}
        onChange={(e) =>
          setFilters((filters) => ({ ...filters, toDate: e.target.value }))
        }
        style={{ color: filters.date ? "black" : "rgba(0, 0, 0, 0.6)" }}
      />
      <select
        value={filters.project || ""}
        onChange={(e) =>
          setFilters((filters) => ({ ...filters, project: e.target.value }))
        }
        style={{ color: filters.project ? "black" : "rgba(0, 0, 0, 0.6)" }}
      >
        <option value="">All Projects</option>
        {projectNames.map((project) => (
          <option value={project} key={project}>
            {project}
          </option>
        ))}
      </select>

      <select
        value={filters.task || ""}
        onChange={(e) =>
          setFilters((filters) => ({ ...filters, task: e.target.value }))
        }
        style={{ color: filters.task ? "black" : "rgba(0, 0, 0, 0.6)" }}
      >
        <option value="">All Tasks</option>
        {taskNames.map((task) => (
          <option value={task} key={task}>
            {task}
          </option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Created By"
        value={filters.createdBy || ""}
        onChange={(e) => {
          setFilters((filters) => ({ ...filters, createdBy: e.target.value }));
        }}
        style={{ color: filters.createdBy ? "black" : "rgba(0, 0, 0, 0.6)" }}
      />

      {/* <input
        type="number"
        placeholder="Effort"
        value={filters.effort || ""}
        onChange={(e) =>
          setFilters((filters) => ({ ...filters, effort: e.target.value }))
        }
      />

      <input
        type="text"
        placeholder="Comment"
        value={filters.comment || ""}
        onChange={(e) =>
          setFilters((filters) => ({ ...filters, comment: e.target.value }))
        }
      /> */}

      <span
        onClick={() =>
          setFilters(() => ({
            fromDate: "",
            toDate: "",
            project: "",
            task: "",
            createdBy: user.role === "User" ? user.username : "",
          }))
        }
        className="resetButton"
      >
        X
      </span>
    </div>
  );
}
export default FilterPanel;
