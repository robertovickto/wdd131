const addChapterButton = document.querySelector("button");

const input = document.querySelector("#favchap");

const unorderedList = document.querySelector("ul");

addChapterButton.addEventListener("click", event =>

{

    if (input.value.trim() !== "")
    
    {

        displayList(input.value);

        chaptersArray.push(input.value);

        setChapterList();

        input.value = "";

        input.focus();

        input.placeholder = "Alma 5"

    }

    else
    
    {
        
        input.placeholder = "Please enter a chapter here.";

    }
    
});

function displayList(item)

{
    
    const listItem = document.createElement("li");

    const deleteButton = document.createElement("button");

    listItem.textContent = item;

    deleteButton.textContent = "❌";

    deleteButton.classList.add("delete");

    deleteButton.setAttribute("aria-label", "Close");

    deleteButton.setAttribute("id", "close-button");

    listItem.append(deleteButton);

    unorderedList.append(listItem);

    deleteButton.addEventListener("click", event => {

        unorderedList.removeChild(listItem);

        deleteChapter(listItem.textContent);

        input.focus();

    });

};

function setChapterList()

{

    localStorage.setItem("myFavBOMList", JSON.stringify(chaptersArray));

}

function getChapterList()

{

    return JSON.parse(localStorage.getItem("myFavBOMList"));

}

function deleteChapter(chapter)

{

    chapter = chapter.slice(0, chapter.length - 1);

    chaptersArray = chaptersArray.filter((item) => item !== chapter);

    setChapterList();

}

let chaptersArray = getChapterList() || [];

chaptersArray.forEach(chapter =>

{
    
    displayList(chapter);

});