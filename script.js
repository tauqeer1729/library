// Object.setPrototypeOf(Player.prototype, personalbar.prototype)
const dialog = document.getElementById("my-dialog");
const openButton = document.querySelector(".main + button");

const myLibrary = [];
const formEle = document.querySelector("form");
const body = document.querySelector("body");

const author = document.getElementById("dom-author");

formEle.addEventListener("submit", getValues);
// formEle.addEventListener("submit", checkAuthorInput);

function getValues(event) {
  event.preventDefault();
  let formData = {
    title: this.title.value,
    author: this.author.value,
    pages: this.pages.value,
    haveRead: "not",
  };
  const bookInput = new Book(
    this.title.value,
    this.author.value,
    this.pages.value,
    formData.haveRead,
  );

  console.log(bookInput.id);
  console.log(myLibrary);

  displayBooks("add", bookInput.id);

  const deleteButtons = document.querySelectorAll(`.dlt[data-id]`);
  console.log("im trying to see something here");
  console.log(deleteButtons);
  const dltBtn = deleteButtons[deleteButtons.length - 1];
  console.log(dltBtn);
  // const dltBtn = document.getElementById(bookInput.id); // unnecessary
  console.log(dltBtn);
  dltBtn.addEventListener("click", (e) => {
    let id = e.target.dataset.id;
    // console.log(index);
    displayBooks("delete", id);
  });
  console.log(this.title.value);

  const toggleButtons = document.querySelectorAll(".toggle[data-id]");
  // console.log(toggleButtons);
  const toggleBtn = toggleButtons[toggleButtons.length - 1];
  toggleBtn.addEventListener("click", function (e) {
    const id = e.target.dataset.id;
    const book = FindBookById(id);
    // console.log(book);
    book.toggleRead.bind(book)();
    toggleBtn.innerHTML = book.haveRead;
  });
  dialog.close();
  event.preventDefault();
}

function Book(title, author, pages, haveRead) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.haveRead = haveRead;
  this.id = crypto.randomUUID();
  myLibrary.push(this);
  // this.changeReadStatus() =()=>{
  //   console.log("clicked");
  //   this.haveRead = !this.haveRead;
  // };
}

function addBookToLibrary(book) {}
const main = document.querySelector(".main");

const tableEle = document.createElement("table");
body.append(tableEle);

function displayBooks(fun, id) {
  if (fun == "delete") {
    for (let i = 0; i < myLibrary.length; i++) {
      if (id === myLibrary[i].id) {
        tableEle.deleteRow(i + 1); // first row is the extra row
        myLibrary.splice(i, 1);
      }
    }
  } else if (fun == "add") {
    console.log("here");
    // console.log(myLibrary[-1]);
    console.log(myLibrary);
    let newRow = document.createElement("tr");
    newRow.innerHTML = BookHtml(myLibrary[myLibrary.length - 1]);
    tableEle.appendChild(newRow);
  }
}

function checkAuthorInput() {}

// Book.prototype.changeReadStatus = (book) => {
//   console.log("clicked");
//   if(!book|| book.haveRead==false){
//     book.haveRead=true;
//   }
//   else{
//     book.haveRead=false;
//   }
//   return book.haveRead;
// };

const book1 = new Book("1history of phil", "will", "20", "not");
const book2 = new Book("2history of phil2", "hill", "30", "yes");
const book3 = new Book("3you can win", "shiv khera", 400, "not");
const book4 = new Book("4history of phil2", "hill", "30", "yes");
const book5 = new Book("5you can win", "shiv khera", 400, "not");

// addBookToLibrary(book1);
// addBookToLibrary(book2);
// addBookToLibrary(book3);
// addBookToLibrary(book4);
// addBookToLibrary(book5);

function BookHtml(book) {
  return `<tr>
      <td> ${book.title} </td>
      <td data-id=${book.id}> ${book.author} </td>
      <td> ${book.pages} </td>
      <td> <button class="toggle" data-id=${book.id}> ${book.haveRead} </button></td>
      <td> <button class="dlt" data-id=${book.id}>delete</button> </td>
     </tr>`;
}

tableEle.innerHTML = `<tr>
        <th>title</th>
        <th>author</th>
        <th>pages</th>
        <th>haveRead</th>
      </tr>`;
myLibrary.forEach((book) => {
  tableEle.innerHTML += BookHtml(book);
});

const buttons = document.querySelectorAll(".dlt");
console.log(buttons);

buttons.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    let id = e.target.dataset.id;
    // console.log(index);
    displayBooks("delete", id);
  });
});

// function dltByClick(e) {
//   console.log(e.target.dataset.id);
//   dltBookById(e.target.dataset.id);
//   console.log(myLibrary);
//   displayBooks();
// }
// function dltBookById(id) {
//   for (let i = 0; i < myLibrary.length; i++) {
//     if (id === myLibrary[i].id) {
//       myLibrary.splice(i, 1);
//       // console.log(myLibrary);
//     }
//   }
// }

// dltBookById(myLibrary[0].id);
// dltBookById(myLibrary[0].id);

function FindBookById(id) {
  for (let i = 0; i < myLibrary.length; i++) {
    if (id === myLibrary[i].id) {
      return myLibrary[i];
    }
  }
}

const readButtons = document.querySelectorAll(".toggle");
console.log(readButtons);
readButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const id = e.target.dataset.id;
    const book = FindBookById(id);
    // console.log(book);
    book.toggleRead.bind(book)();
    btn.innerHTML = book.haveRead;
    // btn.innerHTML = btn.innerHTML == "yes" ? "not" : "yes";
    // btn.innerHTML == "read"
    //   ? btn.classList.add("read")
    //   : btn.classList.remove("read");
  });
});

Book.prototype.toggleRead = function () {
  // console.log(`toggle read status of ${this.title}`);
  const currStatus = this.haveRead;
  this.haveRead = currStatus == "yes" ? "not" : "yes";
};
