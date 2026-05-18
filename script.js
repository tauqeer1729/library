// Object.setPrototypeOf(Player.prototype, personalbar.prototype)
const dialog = document.getElementById("my-dialog");
const openButton = document.querySelector(".main + button");
const declineButton = document.getElementById("decline");
const acceptButton = document.getElementById("accept");
const myLibrary = [];
const formEle = document.querySelector("form");

formEle.addEventListener("submit", getValues);

function getValues(event) {
  let formData = {
    title: this.title.value,
    author: this.author.value,
    pages: this.pages.value,
    haveRead: "no",
  };
  addBookToLibrary(
    formData.title,
    formData.author,
    formData.pages,
    formData.haveRead,
  );
  console.log(myLibrary);
  // console.log(this.title.value);
  dialog.close();
  event.preventDefault();
}

function Book(title, author, pages, haveRead) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.haveRead = haveRead;
  this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author, pages, haveRead) {
  let book = new Book(title, author, pages, haveRead);
  myLibrary.push(book);
  displayBooks();
}
const main = document.querySelector(".main");

const table = document.createElement("table");
table.innerHTML = `<tr>
        <th>title</th>
        <th>author</th>
        <th>pages</th>
        <th>haveRead</th>
      </tr>`;
function displayBooks() {
  let last = myLibrary.length - 1;
  table.innerHTML += `<tr>
      <td> ${myLibrary[last]["title"]} </td>
      <td> ${myLibrary[last]["author"]} </td>
      <td> ${myLibrary[last]["pages"]} </td>
      <td> ${myLibrary[last]["haveRead"]} </td>
     </tr>`;

  main.appendChild(table);
}

addBookToLibrary("history of phil", "will", "20", "no");
addBookToLibrary("history of phil2", "hill", "30", "yes");
addBookToLibrary("you can win", "shiv khera", 400, "no");

console.log(myLibrary[1]["title"]);
