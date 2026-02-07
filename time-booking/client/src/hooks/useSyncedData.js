import { useMemo } from "react";
import { useRecordStore, useUserStore, useProjectStore } from "@/store/dataStore";

function useSyncedData(dataType) {
  const records = useRecordStore((state) => state.records);
  const users = useUserStore((state) => state.users);
  const projects = useProjectStore((state) => state.projects);

  const usersById = useUserStore((state) => state.usersById);
  const projectsById = useProjectStore((state) => state.projectsById);

  const syncedData = useMemo(() => {
    if (dataType === "records") {
      return records.map((record) => ({
        ...record,
        createdBy: usersById[record.createdById]?.username || record.createdBy,
        project: projectsById[record.projectId]?.name || record.project,
      }));
    }

    if (dataType === "users") {
      return users.map((user) => ({
        ...user,
        deputyOf: usersById[user.deputyOfId]?.username || user.deputyOf,
        projectAdmins: user.projectAdminsId.map(id => usersById[id]?.username).filter(Boolean) || [],
      }));
    }

    if (dataType === "projects") {
      return projects.map((project) => ({
        ...project,
        createdBy:
          usersById[project.createdById]?.username || project.createdBy,
        projectAdmin:
          usersById[project.projectAdminId]?.username || project.projectAdmin,
      }));
    }

    return [];
  }, [dataType, records, users, projects, usersById, projectsById]);

  return syncedData;
}

export default useSyncedData;
