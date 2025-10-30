const list = document.querySelector(".list");
const input = document.querySelector("input");
const addBtn = document.querySelector(".create-btn");
const buttons = document.querySelectorAll(".buttons button");

let content = [];
let type = "All";
let id = 1;

const ListItem = (item, index) => {
  return `
    <div class="item" data-index="${index}">
      <input class="checkbox" type="checkbox" ${item.isDone ? "checked" : ""} />
      <p>${item.text}</p>
      <button class="delete-btn">Delete</button>
    </div>
  `;
};

addBtn.addEventListener("click", () => {
  if (input.value.trim() === "") return;
  content.push({ id: id++, text: input.value, isDone: false });
  input.value = "";
  render();
});

buttons.forEach((btn, i) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("chosen"));
    btn.classList.add("chosen");
    type = i === 0 ? "All" : i === 1 ? "Active" : "Completed";
    render();
  });
});

const render = () => {
  const elements = content
    .filter((item) =>
      type === "All" ? true : type === "Active" ? !item.isDone : item.isDone
    )
    .map((item) => ListItem(item, content.indexOf(item)))
    .join("");

  list.innerHTML = elements;
  addListeners();
};

const addListeners = () => {
  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const index = Number(e.target.parentElement.dataset.index);
      content.splice(index, 1);
      render();
    });
  });

  document.querySelectorAll(".checkbox").forEach((checkbox) => {
    checkbox.addEventListener("change", (e) => {
      const index = Number(e.target.parentElement.dataset.index);
      content[index].isDone = e.target.checked;
      render();
    });
  });
};
