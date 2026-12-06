const addChapterButton = document.querySelector("button");

const input = document.querySelector("#favchap");

const unorderedList = document.querySelector("ul");

addChapterButton.addEventListener("click", event => {

    if (input.value.trim() !== "")
    
    {

        const listItem = document.createElement("li");

        const deleteButton = document.createElement("button");

        listItem.textContent = input.value;

        deleteButton.textContent = "❌";

        deleteButton.setAttribute("aria-label", "Close");

        deleteButton.setAttribute("id", "close-button");

        listItem.append(deleteButton);

        unorderedList.append(listItem);

        deleteButton.addEventListener("click", event => {

            unorderedList.removeChild(listItem);

            input.focus();

        });

        input.value = "";

        input.focus();

        input.placeholder = "Alma 5"

    }

    else {
        
        input.placeholder = "Please enter a chapter here.";

    }
    
});