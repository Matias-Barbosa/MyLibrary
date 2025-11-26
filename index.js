const myLibrary = []

function Book(title, author, pages){
    this.id = crypto.randomUUID()
    this.title = title
    this.author = author
    this.pages = pages
}

book1 = new Book("1984", "George Orwell", 400)
book2 = new Book("Neuromancer", "William Gibson", 300)
book3 = new Book("Assasins creed", "Ubisoft", 240)
book4 = new Book("Star Wars", "George Lucas", 150)


function addBookToLibrary(Book){
    myLibrary.push(Book)
}

addBookToLibrary(book1)
addBookToLibrary(book2)
addBookToLibrary(book3)
addBookToLibrary(book4)


for(var i=0; i < myLibrary.length; i++){
    console.log(myLibrary[i])
}

const tbl = document.createElement("table");
const tblBody = document.createElement("tbody");

for (let i = 0; i < myLibrary.length; i++){
    const row = document.createElement("tr");
    const cell = document.createElement("td")
    const cellText = document.createTextNode(`teste: ${myLibrary[i].title}`)
    cell.appendChild(cellText);
    row.appendChild(cell)
    tblBody.appendChild(row)

    tbl.appendChild(tblBody);
    document.body.appendChild(tbl);
    tbl.setAttribute("border", "2");
}
