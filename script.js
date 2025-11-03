document.querySelector(".click").onclick = function () {
  let value = document.querySelector("input").value.trim();

  if (value !== "") {
    let tag = document.createElement("div");
    tag.className = "task";
    tag.innerHTML = `
      <span>${value}</span>
      <i class='bx bx-x delete'></i>
    `;

    document.getElementById("tag").appendChild(tag);
    document.querySelector("input").value = "";
  } else {
    alert("Please write something!");
  }
};

// Delete button functionality
document.getElementById("tag").addEventListener("click", function (e) {
  if (e.target.classList.contains("delete")) {
    e.target.parentElement.remove();
  }
});
