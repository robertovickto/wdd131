const year = document.querySelector("#currentyear");

const today = new Date();

year.textContent = today.getFullYear();

// Set the page's "last modified" date and time.

document.getElementById("lastModified").textContent = document.lastModified


const products = [

    {

        id: "fc-1888",
        name: "flux capacitor",
        averagerating: 4.5

    },

    {

        id: "fc-2050",
        name: "power laces",
        averagerating: 4.7

    },

    {

        id: "fs-1987",
        name: "time circuits",
        averagerating: 3.5

    },

    {

        id: "ac-2000",
        name: "low voltage reactor",
        averagerating: 3.9

    },

    {

        id: "jj-1969",
        name: "warp equalizer",
        averagerating: 5.0

    }

];

const selectProduct = document.querySelector("select");

if (selectProduct)

{

    products.forEach(product =>
    
    {

        const option = document.createElement("option");

        option.textContent = product.name;

        option.setAttribute("value", product.id);

        selectProduct.append(option);

    });

}

const urlParams = new URLSearchParams(window.location.search);

let reviewCount = Number(window.localStorage.getItem("reviewCount")) || 0;

if (urlParams.toString().length > 0)

{

    reviewCount++;

    window.localStorage.setItem("reviewCount", reviewCount);

    window.history.replaceState({}, document.title, window.location.pathname);

}

document.querySelector("#numberOfReviews").textContent = reviewCount;



// if (window.location.pathname.includes("review.html"))

// {

//     let currentCount = Number(localStorage.getItem("reviewCount")) || 0;

//     let newCount = (currentCount) + 1;

//     localStorage.setItem("reviewCount", newCount);

//     document.querySelector("#numberOfReviews").textContent = newCount;

// }