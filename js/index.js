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

// I need to do this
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
  for (let i = 0; i < myLibrary.length; i++) {
    console.log(i, myLibrary[i].info());
  }
}
displayBooks();
