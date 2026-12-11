// Task 1: Welcome Message
alert("Welcome to Online Book Store");

// Task 2: Change Heading on Click
document.getElementById("heading").addEventListener("click", function() {
    this.innerHTML = "MCA Digital Library";
});

// Task 3: Show Available Books
document.getElementById("availableBtn").addEventListener("click", function() {

    var books = document.querySelectorAll(".book");

    books[0].innerHTML = "Java Programming";
    books[1].innerHTML = "Python Programming";
    books[2].innerHTML = "Web Technology";

});

// Task 4: Show Favourite Books
document.getElementById("favouriteBtn").addEventListener("click", function() {

    var books = document.querySelectorAll(".book");

    var favouriteBooks = [
        "Java Programming",
        "Python Programming",
        "Database Management"
    ];

    for (var i = 0; i < books.length; i++) {
        books[i].innerHTML = favouriteBooks[i];
        books[i].style.color = "red";
        books[i].style.fontWeight = "bold";
    }

    document.getElementById("count").innerHTML =
        "Total Favourite Books: " + favouriteBooks.length;

});

// Task 5: Search Book
document.getElementById("searchBook").addEventListener("input", function() {

    var bookName = this.value;

    document.getElementById("searchResult").innerHTML =
        "Typed Book Name: " + bookName;

    document.getElementById("charCount").innerHTML =
        "Total Characters: " + bookName.length;

});

// Task 6: Category Selection
document.getElementById("category").addEventListener("change", function() {

    document.getElementById("categoryResult").innerHTML =
        "Selected Category: " + this.value;

});

// Task 7: Mouse Events
var card = document.getElementById("bookCard");

card.addEventListener("mouseover", function() {
    card.style.backgroundColor = "lightgreen";
});

card.addEventListener("mouseout", function() {
    card.style.backgroundColor = "lightyellow";
});

// Task 8: Enquiry Form
var nameField = document.getElementById("name");

nameField.addEventListener("focus", function() {
    nameField.style.border = "2px solid blue";
});

nameField.addEventListener("blur", function() {
    nameField.style.border = "1px solid gray";
});

document.getElementById("enquiryForm").addEventListener("submit", function(event) {

    event.preventDefault();

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();

    if (name !== "" && email !== "") {
        document.getElementById("message").innerHTML =
            "Enquiry Submitted Successfully";
    }
    else {
        document.getElementById("message").innerHTML =
            "Please fill all fields";
    }

});