let books = [];

function addbook() {
    let name = document.getElementById("bookname").value;
    let author = document.getElementById("author").value;
    
    if (name == "" || author == "") {
        alert("enter all details");
        return;
    }
    
    books.push({ name, author });
    displaybooks();
}

function displaybooks() {
    let list = document.getElementById("booklist");
    list.innerHTML = "";
    
    books.forEach((book, index) => {
        list.innerHTML += `
        <tr>
            <td>${book.name}</td>
            <td>${book.author}</td>
            <td><button onclick="deletebook(${index})">Delete</button></td>
        </tr>`;
    });
}

function deletebook(index) {
    books.splice(index, 1);
    displaybooks();
}