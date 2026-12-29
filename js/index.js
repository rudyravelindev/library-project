function Book(title, author, page, read) {
  if (!new.target) {
    throw new Error('You must use "new" operator to call the constructor.');
  }
  this.title = title;
  this.author = author;
  this.page = page;
  this.read = read;
  this.id = crypto.randomUUID();

  this.info = function () {
    return `${this.title} by ${this.author}, ${this.page} pages, ${
      this.read ? 'already read ' : 'not read yet'
    }`;
  };
}
Book.prototype.toggleRead = function () {
  this.read = !this.read;
};
const theHobbit = new Book('The Coder', 'Rudy', 250, true);
const moneyMaker = new Book('The way we see Money', 'Jackson', 750, true);

console.log(theHobbit);
console.log(moneyMaker);

const myLibrary = [];

function addBookToLibrary(title, author, page, read) {
  const theHaitian = new Book(title, author, page, read);
  myLibrary.push(theHaitian);
}
addBookToLibrary('The Haitian', 'Jean', 990, true);
addBookToLibrary('Haiti Cherie', 'James Jean Pierre', 1090, false);
addBookToLibrary('Haiti Cherie Vol II', 'James Jean Pierre', 2090, false);

console.log(myLibrary);

function displayBooks() {
  const myContainer = document.getElementById('container');
  myContainer.innerHTML = '';
  for (let i = 0; i < myLibrary.length; i++) {
    console.log(i, myLibrary[i].info());
    const card = document.createElement('div');
    card.classList.add('card');
    card.textContent = `${myLibrary[i].title} by ${myLibrary[i].author}, ${myLibrary[i].page} pages, `;

    const status = document.createElement('span');
    status.classList.add('read-status');
    status.textContent = myLibrary[i].read ? 'already read' : 'not read yet';
    card.appendChild(status);
    const btn = document.createElement('button');
    btn.textContent = 'Delete';
    btn.dataset.id = myLibrary[i].id;
    card.appendChild(btn);
    const toggleBtn = document.createElement('button');
    toggleBtn.classList.add('toggle-btn');
    toggleBtn.textContent = 'Toggle Read';
    toggleBtn.textContent = 'Toggle Read';
    toggleBtn.dataset.id = myLibrary[i].id;

    card.appendChild(toggleBtn);
    btn.addEventListener('click', (event) => {
      console.log(btn.dataset.id);
      const index = myLibrary.findIndex((book) => book.id === btn.dataset.id);
      myLibrary.splice(index, 1);
      displayBooks();
    });

    toggleBtn.addEventListener('click', () => {
      const book = myLibrary.find((book) => book.id === toggleBtn.dataset.id);
      book.toggleRead();
      displayBooks();
    });

    myContainer.appendChild(card);
  }
}
displayBooks();

const myFormBook = document.getElementById('bookForm');
myFormBook.addEventListener('submit', (event) => {
  event.preventDefault();

  const title = document.getElementById('title').value;
  const author = document.getElementById('author').value;
  const pages = Number(document.getElementById('pages').value);
  const isRead = document.getElementById('read').checked;

  addBookToLibrary(title, author, pages, isRead);
  displayBooks();
});
