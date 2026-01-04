//!--------- active/inactive button
//* Follow www.github.com/Ashkar-Husain

const buttons = document.querySelectorAll(".task");
let activeBtn = "Today";

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const prevActive = document.querySelector(".task.active");
    if (prevActive) {
      prevActive.classList.remove("active");
      prevActive.disabled = false; // re-enable previously active
    }

    button.classList.add("active");
    button.disabled = true;

    activeBtn = button.innerText;

    //*Show Dynamic Data in the table
    showDynamicTable(activeBtn);
  });
});

//* Storing Data in local storage

addTaskBtn = document.querySelector("#addTaskBtn");
addTaskBtn.addEventListener("click", () => {
  const title = document.querySelector("#title").value.trim();
  const priority = document.querySelector("#priority").value.trim();
  const deadline = document.querySelector("#deadline").value.trim();
  const comment = document.querySelector("#comment").value.trim();
  let error = 0;

  if (!title) {
    document.querySelector("#title_error").innerHTML =
      "This field is required!";
    error++;
  } else {
    document.querySelector("#title_error").innerHTML = "";
  }

  if (!priority) {
    document.querySelector("#priority_error").innerHTML =
      "This field is required!";
    error++;
  } else {
    document.querySelector("#priority_error").innerHTML = "";
  }

  if (!deadline) {
    document.querySelector("#deadline_error").innerHTML =
      "This field is required!";
    error++;
  } else {
    document.querySelector("#deadline_error").innerHTML = "";
  }

  if (!comment) {
    document.querySelector("#comment_error").innerHTML =
      "This field is required!";
    error++;
  } else {
    document.querySelector("#comment_error").innerHTML = "";
  }

  if (error !== 0) {
    return;
  }

  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  const newTask = {
    id: Date.now(),
    task: title,
    priority: priority,
    deadline: deadline,
    comment: comment,
    status: "Pending",
  };

  Swal.fire({
    title: "Are you sure you want to add new task?",
    showDenyButton: true,
    showCancelButton: true,
    confirmButtonText: "Yes",
    denyButtonText: `No`,
  }).then((result) => {
    if (result.isConfirmed) {
      tasks.push(newTask);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      Swal.fire("Saved!", "", "success");
      showDynamicTable();
      location.reload();
    } else if (result.isDenied) {
      Swal.fire("Changes are not saved", "", "info");
    }
  });
});

//*Show Dynamic Data in the table
// function showDynamicTable(activeBtn) {
//     activeBtn = activeBtn === undefined ? "Today" : activeBtn;
//     const parentCard = document.querySelector("#parentCard");
//     const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

//     let innerCard = "";
//     if (tasks.length > 0) {
//         for (let task of tasks) {
//             innerCard += `
//         <div class="inner-card">
//             <span>
//                 <input type="checkbox"  onclick="submitAsCompleted(this,${task.id})" class="checkbox" />
//             </span>
//             <span>${task.task}</span>
//             <span class="clock">
//                 <i class="fa fa-clock-o" aria-hidden="true"></i> ${task.deadline}
//             </span>
//             <span>
//                 <i class="fa fa-edit"></i> <i class="fa fa-trash"></i>
//             </span>
//         </div>
//         `;
//         }
//     } else {
//         innerCard += `<span style="text-align:center; color: red;">No Data Found!</span>`;
//     }

//     parentCard.innerHTML = innerCard;
// }

function showDynamicTable(activeBtn = "Today") {
  const parentCard = document.querySelector("#parentCard");
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  const todayDate = new Date().toLocaleDateString();

  let filteredTasks = tasks.filter((task) => {
    const taskDate = new Date(task.deadline).toLocaleDateString();

    if (activeBtn === "Completed") return task.status === "Completed";
    if (task.status === "Completed") return false;

    if (activeBtn === "Today") return taskDate === todayDate;
    if (activeBtn === "Pending") return taskDate > todayDate;
    if (activeBtn === "Overdue") return taskDate < todayDate;
  });

  //   console.log(filteredTasks);

  let innerCard = "";

  if (filteredTasks.length > 0) {
    filteredTasks.forEach((task, index) => {
      const isCompleted = task.status === "Completed";
      const isDisabled = isCompleted || index !== 0;

      innerCard += `
        <div class="inner-card">
          <span>
            <input
              type="checkbox"
              class="checkbox"
              ${isCompleted ? "checked" : ""}
              ${isDisabled ? "disabled" : ""}
              onclick="submitAsCompleted(this, ${task.id})"
            />
          </span>
          <span>${task.task}</span>
          <span class="clock">
            <i class="fa fa-clock-o"></i> ${new Date(
              task.deadline
            ).toLocaleDateString("en-IN", {
              year: "numeric",
              month: "long",
              day: "2-digit",
            })}
          </span>
          <span>
            <i id="updateTask" onclick="updateTask(${task.id})" class="fa fa-edit"></i>
            <i onclick="deleteTask(${task.id})" class="fa fa-trash"></i>
          </span>
        </div>
      `;
    });
  } else {
    innerCard = `<span style="text-align:center; color:red;">No Data Found!</span>`;
  }

  parentCard.innerHTML = innerCard;
}

let getActiveBtn = document.querySelector(".task.active").innerText;
function deleteTask(id) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  let activeBtn = document.querySelector(".task.active").innerText;

  tasks = tasks.filter((task) => task.id !== id);

  Swal.fire({
    title: "Are you sure you want to delete this task?",
    showDenyButton: true,
    showCancelButton: true,
    confirmButtonText: "Yes",
    denyButtonText: `No`,
  }).then((result) => {
    if (result.isConfirmed) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
      showDynamicTable(activeBtn);
    } else if (result.isDenied) {
      Swal.fire("Changes are not saved", "", "info");
    }
  });
}

// const checkboxes = document.querySelectorAll(".checkbox");

// //* enable first checkbox
// if (checkboxes.length > 0) {
//   checkboxes[0].disabled = false;
// }

// //* optional: disable the rest
// for (let i = 1; i < checkboxes.length; i++) {
//   checkboxes[i].disabled = true;
// }

function submitAsCompleted(checkbox, id) {
  const checkStatus = checkbox.checked;
  let activeBtn = document.querySelector(".task.active").innerText;

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  Swal.fire({
    title: "Are you sure you want to mark as completed?",
    showDenyButton: true,
    showCancelButton: true,
    confirmButtonText: "Yes",
    denyButtonText: `No`,
  }).then((result) => {
    if (result.isConfirmed) {
      tasks = tasks.map((task) => {
        if (task.id === id) {
          return { ...task, status: "Completed" };
        }
        return task;
      });
      localStorage.setItem("tasks", JSON.stringify(tasks));
      Swal.fire("Saved!", "Task updated successfully!", "success");
      //   location.reload();
      showDynamicTable(activeBtn);
    } else if (result.isDenied) {
      Swal.fire("Changes are not saved", "", "info");
    }
  });
}

const updateModal = new bootstrap.Modal(
  document.getElementById("updateTaskModal")
);

function updateTask(id) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const title = document.querySelector("#title_update");
  const priority = document.querySelector("#priority_update");
  const deadline = document.querySelector("#deadline_update");
  const comment = document.querySelector("#comment_update");
  const task_id = document.querySelector("#id_update");

  const thisTask = tasks.find(task => { return task.id === id});
  if (!thisTask) return;

  
  
  title.value = thisTask.task;
  priority.value = thisTask.priority;
  deadline.value = thisTask.deadline;
  comment.value = thisTask.comment;
  task_id.value = thisTask.id;
  
  updateModal.show();
}


let updateTaskBtn = document.querySelector("#updateTaskBtn");
updateTaskBtn.addEventListener("click", () => {
  const title = document.querySelector("#title_update").value.trim();
  const priority = document.querySelector("#priority_update").value.trim();
  const deadline = document.querySelector("#deadline_update").value.trim();
  const comment = document.querySelector("#comment_update").value.trim();
  const id = Number(document.querySelector("#id_update").value.trim());
  let activeBtn = document.querySelector(".task.active").innerText;
  let error = 0;

  if(!id){
    alert("Something went wrong, please try again later!");
    return;
  }

  if (!title) {
    document.querySelector("#title_update_error").innerHTML =
      "This field is required!";
    error++;
  } else {
    document.querySelector("#title_update_error").innerHTML = "";
  }

  if (!priority) {
    document.querySelector("#priority_update_error").innerHTML =
      "This field is required!";
    error++;
  } else {
    document.querySelector("#priority_update_error").innerHTML = "";
  }

  if (!deadline) {
    document.querySelector("#deadline_update_error").innerHTML =
      "This field is required!";
    error++;
  } else {
    document.querySelector("#deadline_update_error").innerHTML = "";
  }

  if (!comment) {
    document.querySelector("#comment_update_error").innerHTML =
      "This field is required!";
    error++;
  } else {
    document.querySelector("#comment_update_error").innerHTML = "";
  }

  if (error !== 0) {
    return;
  }

  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  const index = tasks.findIndex(task => task.id === id);
  if (index === -1) {
    Swal.fire("Error", "Task not found!", "error");
    return;
  }


//   const updateTask = {    
//     task: title,
//     priority: priority,
//     deadline: deadline,
//     comment: comment,    
//   };

  Swal.fire({
    title: "Are you sure you want to update this task?",
    showDenyButton: true,
    showCancelButton: true,
    confirmButtonText: "Yes",
    denyButtonText: `No`,
  }).then((result) => {
    if (result.isConfirmed) {
    //   tasks.push(newTask);
     tasks[index] = {
        ...tasks[index],
        task: title,
        priority: priority,
        deadline: deadline,
        comment: comment,
      };


      localStorage.setItem("tasks", JSON.stringify(tasks));
      Swal.fire("Success!", "Request completed successfully!", "success");
      showDynamicTable(activeBtn);
    //   location.reload();
    updateModal.hide();
    } else if (result.isDenied) {
      Swal.fire("Changes are not saved", "", "info");
    }
  });
});

showDynamicTable(getActiveBtn);
