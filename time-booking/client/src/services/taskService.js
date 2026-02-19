import api from "./api";
import { useTaskStore } from "@/store/dataStore";
import { useAlertStore } from "@/store/modalWindowStore";

class TaskService {
  // the same - if there are no fields and constructor in class - the better decision is using simple object

  async getTasks() {
    try {
      const response = await api.get("/tasks");
      if (!response.data) {
        console.log({ message: "Error in route get/tasks" });
        //is not it needed to add alert ?
        return false;
      }
      useTaskStore.getState().setTasks(response.data);
      // why is next line commented ?
      // useAlertStore.getState().addAlert(`Get tasks`, `Count: ${response.data.length}`, "success")
      return true;
    } catch (e) {
      const errorMessage =
        e.response?.data?.message || e.message || "Unknown error";
      useAlertStore
        .getState()
        .addAlert("Tasks not received", errorMessage, "error");
      return false;
    }
  }

  async createTask(newTask, setError) {
    try {
      const response = await api.post("/task", newTask);
      if (!response.data) {
        console.log({ message: "Error in route post/task" });
        // is not it needed to add alert ?
        return false;
      }
      useTaskStore.getState().addTask(response.data.name);
      useAlertStore
        .getState()
        .addAlert(`Task added`, `Name: ${response.data.name}.`, "success");
      return true;
    } catch (e) {
      const errorMessage =
        e.response?.data?.message || e.message || "Unknown error";
      setError?.("Task not added");
      useAlertStore
        .getState()
        .addAlert("Task not added", errorMessage, "error");
      return false;
    }
  }

  async editTask(updatedTask, setError) {
    try {
      const response = await api.put(
        `/ task / ${updatedTask.oldData}`,
        updatedTask,
      );
      if (!response.data) {
        console.log({ message: "Error in route put/task" });
        //is not it needed to add alert ?
        return false;
      }
      useTaskStore.getState().updateTask(response.data);
      useAlertStore
        .getState()
        .addAlert(`Task updated`, `Name: ${response.data.name}.`, "success");
      return true;
    } catch (e) {
      const errorMessage =
        e.response?.data?.message || e.message || "Unknown error";
      setError?.("Task not updated");
      useAlertStore
        .getState()
        .addAlert("Task not updated", errorMessage, "error");
      return false;
    }
  }

  async deleteTask(deletedTask) {
    try {
      const response = await api.delete(`/ task / ${deletedTask.name}`);
      if (!response.data) {
        console.log({ message: "Error in route delete/task" });
        //is not it needed to add alert ?
        return false;
      }
      useTaskStore.getState().deleteTask(response.data);
      useAlertStore
        .getState()
        .addAlert(`Task deleted`, ` Name: ${response.data.name}.`, "success");
      return true;
    } catch (e) {
      const errorMessage =
        e.response?.data?.message || e.message || "Unknown error";
      useAlertStore
        .getState()
        .addAlert("Task not deleted", errorMessage, "error");
      return false;
    }
  }
}

export default new TaskService();
