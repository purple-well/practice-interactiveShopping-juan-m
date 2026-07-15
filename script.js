// Cache DOM Elements
const itemInput = document.getElementById("itemInput");
const addButton = document.getElementById("addButton");
const shoppingList = document.querySelector("#shoppingList");

// Add Item
addButton.addEventListener("click", addItem);

// Allow Enter key to add item
itemInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        addItem();
    }
});

function addItem() {

    const itemText = itemInput.value.trim();

    if (itemText === "") {
        alert("Please enter an item.");
        return;
    }

    // Create List Item
    const li = document.createElement("li");

    // Item Text
    const span = document.createElement("span");
    span.textContent = itemText;

    // Button Container
    const actions = document.createElement("div");
    actions.className = "actions";

    // Edit Button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    // Remove Button
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";

    // Remove Function
    removeBtn.addEventListener("click", function () {
        shoppingList.removeChild(li);
    });

    // Edit Function
    editBtn.addEventListener("click", function () {

        if (editBtn.textContent === "Edit") {

            const editInput = document.createElement("input");
            editInput.type = "text";
            editInput.value = span.textContent;

            li.replaceChild(editInput, span);

            editBtn.textContent = "Save";

        } else {

            const newText = li.querySelector("input").value.trim();

            if (newText !== "") {

                span.textContent = newText;

                li.replaceChild(span, li.querySelector("input"));

                editBtn.textContent = "Edit";

            }
        }

    });

    actions.appendChild(editBtn);
    actions.appendChild(removeBtn);

    li.appendChild(span);
    li.appendChild(actions);

    shoppingList.appendChild(li);

    itemInput.value = "";
    itemInput.focus();

}

/*const itemInput = document.getElementById("itemInput");
const addButton = document.getElementById("addButton");
const shoppingList = document.querySelector("#shoppingList");

addButton.addEventListener("click", addItem); 

itemInput.addEventListener("keypress", function(event){
if(event.key === "Enter"){
addItem();
}
});

function addItem(){

const itemText = itemInput.value.trim();

if(itemText === ""){
alert("Please enter an item.");
return;
}

const listItem = document.createElement("li");
const itemSpan = document.createElement("span"); 
itemSpan.textContent = itemText
*/
/*
const listItem = document.createElement("listItem");
const textItem = document.createElement("textItem");
const editButton = document.createElement("button");
const removeButton = document.createElement("removeButton");
const element = document.getElementById("demo");element.remove();
*/
/*}*/

