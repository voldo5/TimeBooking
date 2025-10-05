function onSelectTask(onDone, onCancel, loadTaskFunc) {
  document.body.style.filter = "brightness(0.8)"; // Dim the main screen
  const dlg = document.getElementById("TaskSelectDlg");
  dlg.style.display = "block";
  dlg.onTaskSelected = onDone;
  dlg.onTaskSelectionCanceled = onCancel;
  let tasks = loadTaskFunc();
  showTasksInGrid(tasks);
  dlg.showModal();
  const closeModalBtn = document.getElementById("closeModalBtn");
  closeModalBtn.addEventListener("click", function (event) {
    closeTaskSelect();
  });
  dlg.addEventListener("click", function (event) {
    if (event.target === dlg) {
      closeTaskSelect();
    }
  });
}
function closeTaskSelect(selectedTaskName) {
  const dlg = document.getElementById("TaskSelectDlg");
  document.getElementById("FilterTasks").value = "";
  const onDone = dlg.onTaskSelected;
  const onCancel = dlg.onTaskSelectionCanceled;
  dlg.close();
  dlg.style.display = "none";
  document.body.style.filter = "";
  if (selectedTaskName) onDone(selectedTaskName);
  else if (onCancel) onCancel();
}

//const arr = testGenTasks(20);
function showTasksInGrid(tasks) {
  removeAllChildNodesById("taskTblBodyId");
  const grouppedtasks = groupTasksByName(tasks);
  grouppedtasks.forEach((task) => {
    addTaskRec(task);
  });
}
function addTaskRec(rec) {
  const task1Template = { task: "Task1", effort: 0, date: "2020-01-01" };
  let tb = document.getElementById("taskTblBodyId");
  let taskCols = Object.keys(task1Template);
  let newrow = document.createElement("tr");
  for (let fld of taskCols) {
    let td = document.createElement("td");
    td.textContent = rec[fld];
    newrow.appendChild(td);
  }
  var aElm = document.createElement("a");
  var createAText = document.createTextNode("Select and Exit");
  aElm.setAttribute("href", "#");
  aElm.appendChild(createAText);
  aElm.onclick = onSelTask;
  let tdLink = document.createElement("td");
  tdLink.appendChild(aElm);
  newrow.appendChild(tdLink);
  tb.appendChild(newrow);
}
function onSelTask(event) {
  let a = event.currentTarget;
  const tr = a.parentElement.parentElement;
  const task = tr.cells[0].innerText;
  closeTaskSelect(task);
}
function onKeyUpTaskFilter() {
  let input = document.getElementById("FilterTasks").value.toUpperCase();
  const table = document.getElementById("TaskTableId");
  const trs = table.getElementsByTagName("tr");

  for (let i = 1; i < trs.length; i++) {
    const td = trs[i].getElementsByTagName("td")[0];
    if (td) {
      const txtValue = td.textContent || td.innerText;
      trs[i].style.display =
        txtValue.toUpperCase().indexOf(input) > -1 ? "" : "none";
    }
  }
}

function groupTasksByName(recs) {
  // {task:, effort:, date:}
  let tasksMap = new Map();
  recs.forEach((x) => {
    if (tasksMap.has(x.task)) {
      let agrTask = tasksMap.get(x.task);
      agrTask.effort += x.effort;
      agrTask.date = maxSting(agrTask.date, x.date);
    } else {
      tasksMap.set(x.task, { task: x.task, effort: x.effort, date: x.date });
    }
  });
  let myArray = Array.from(tasksMap, ([key, value]) => value);
  myArray = myArray.sortBy("date", "desc");
  return myArray;
}
