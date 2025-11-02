let form = document.getElementById("activityForm");
let list = document.getElementById("activityList");
let msg = document.getElementById("msg");

let activities = JSON.parse(localStorage.getItem("activities")) || [];

function showActivities() {
  list.innerHTML = "";

  activities.forEach((item, index) => {
    let div = document.createElement("div");
    div.className = "activity-item";
    div.innerHTML = `
      <h4 class="${item.done ? 'done' : ''}">${item.name}</h4>
      <p>${item.date || ''} ${item.time || ''}</p>
      <p>${item.desc || ''}</p>
      <button onclick="markDone(${index})">${item.done ? 'Undo' : 'Complete'}</button>
      <button onclick="deleteActivity(${index})">Delete</button>
    `;
    list.appendChild(div);
  });

  localStorage.setItem("activities", JSON.stringify(activities));
}

form.addEventListener("submit", function(e) {
  e.preventDefault();

  if(!form.actName.value) {
    msg.innerText = "⚠ Enter activity name!";
    setTimeout(() => msg.innerText = "", 2000);
    return;
  }

  activities.push({
    name: form.actName.value,
    date: form.actDate.value || '',
    time: form.actTime.value || '',
    desc: form.actDesc.value || '',
    done: false
  });

  form.reset();
  msg.innerText = "✅ Activity Added!";
  setTimeout(() => msg.innerText = "", 2000);

  showActivities();
});

function deleteActivity(i) {
  activities.splice(i, 1);
  showActivities();
}

function markDone(i) {
  activities[i].done = !activities[i].done;
  showActivities();
}

window.onload = showActivities;
