
// Object.setPrototypeOf(Player.prototype, personalbar.prototype)

const myLibrary=[];

function Book(title, author, pages, haveRead){
  this.title=title;
  this.author=author;
  this.pages=pages;
  this.haveRead=haveRead;
  this.id=crypto.randomUUID();
}

function addBookToLibrary(title, author, pages, haveRead){
  let book=new Book(title, author, pages, haveRead);
  myLibrary.push(book)
}
const main=document.querySelector('.main');

function displayBooks(){
  const table=document.createElement('table');
  table.innerHTML=`<tr>
        <th>title</th>
        <th>author</th>
        <th>pages</th>
        <th>haveRead</th>
      </tr>`;
  for(let i=0;i<myLibrary.length;i++){
    table.innerHTML+=`<tr>
      <td> ${myLibrary[i]["title"]} </td>
      <td> ${myLibrary[i]["author"]} </td>
      <td> ${myLibrary[i]["pages"]} </td>
      <td> ${myLibrary[i]["haveRead"]} </td>
     </tr>`
  }
  main.appendChild(table)
}




addBookToLibrary("history of phil", "will", "20", "no");
addBookToLibrary("history of phil2", "hill", "40", "yes");

displayBooks()


console.log(myLibrary[1]["title"]);