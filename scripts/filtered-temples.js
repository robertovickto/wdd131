const menuButton = document.querySelector("#menu");

const navMenu = document.querySelector("#nav-menu");

menuButton.addEventListener("click", () =>

{
    
    navMenu.classList.toggle("open");

    menuButton.classList.toggle("open");

});

const links = document.querySelectorAll("nav a");

links.forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();

        links.forEach(function (item) {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});


const year = document.querySelector("#currentyear");

const today = new Date();

year.textContent = today.getFullYear();

// Set the page's "last modified" date and time.

document.getElementById("lastModified").textContent = document.lastModified;

const temples =
    
    [
    
        {
        
            templeName: "Aba Nigeria",
            
            location: "Aba, Nigeria",
        
            dedicated: "2005, August, 7",
        
            area: 11500,
        
            imageUrl:
            
                "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
    
        },
    
        {
        
            templeName: "Manti Utah",

            location: "Manti, Utah, United States",

            dedicated: "1888, May, 21",

            area: 74792,

            imageUrl:
            
                "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg"
        
        },
    
        {
        
            templeName: "Payson Utah",
        
            location: "Payson, Utah, United States",
        
            dedicated: "2015, June, 7",
        
            area: 96630,
        
            imageUrl:
            
                "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg"
    
        },
    
        {
        
            templeName: "Yigo Guam",
        
            location: "Yigo, Guam",
        
            dedicated: "2020, May, 2",
        
            area: 6861,
        
            imageUrl:
            
                "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg"
    
        },
    
        {
        
            templeName: "Washington D.C.",
        
            location: "Kensington, Maryland, United States",
        
            dedicated: "1974, November, 19",
        
            area: 156558,
        
            imageUrl:
           
                "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg"
    
        },
    
        {
        
            templeName: "Lima Perú",
        
            location: "Lima, Perú",
       
            dedicated: "1986, January, 10",
       
            area: 9600,
       
            imageUrl:
           
                "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
    
        },
    
        {
        
            templeName: "Mexico City Mexico",
        
            location: "Mexico City, Mexico",
       
            dedicated: "1983, December, 2",
       
            area: 116642,
        
            imageUrl:
          
                "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg"
    
        },

        {

            templeName: "Accra Ghana",

            location: "Accra, Ghana",

            dedicated: "2004, January, 11",

            area: 17500,

            imageUrl:

                "https://churchofjesuschristtemples.org/assets/img/temples/accra-ghana-temple/accra-ghana-temple-71208-thumb.jpg"

        },
        
        {

            templeName: "Durban South Africa",

            location: "Durban, South Africa",

            dedicated: "2020, February, 16",

            area: 19860,

            imageUrl:

                "https://churchofjesuschristtemples.org/assets/img/temples/durban-south-africa-temple/durban-south-africa-temple-7936-thumb.jpg"
            
        },

        {

            templeName: "Harare Zimbabwe",

            location: "Harare, Zimbabwe",

            dedicated: "2026, March, 1",

            area: 17247,

            imageUrl:

                "https://churchofjesuschristtemples.org/assets/img/temples/harare-zimbabwe-temple/harare-zimbabwe-temple-67717-thumb.jpg"
            
        }

];

CreateTempleCard(temples)

function CreateTempleCard(listOfTemples) {

    document.querySelector(".temple-cards").innerHTML = "";

    listOfTemples.forEach(temple => {

        let card = document.createElement("article");
        
        let name = document.createElement("h2");

        let location = document.createElement("p");

        let dedication = document.createElement("p");

        let area = document.createElement("p");

        let image = document.createElement("img");


        name.textContent = temple.templeName;

        location.innerHTML = `<span> Location:</span> ${temple.location}`;

        dedication.innerHTML = `<span> Dedicated:</span> ${temple.dedicated}`;

        area.innerHTML = `<span> Area:</span> ${temple.area}`;

        image.setAttribute("src", temple.imageUrl);

        image.setAttribute("alt", `${temple.templeName} Temple`);

        image.setAttribute("loading", "lazy");


        card.appendChild(name);
        
        card.appendChild(location);

        card.appendChild(dedication);

        card.appendChild(area);

        card.appendChild(image);


        document.querySelector(".temple-cards").appendChild(card);

    });

}


    const oldTemples = temples.filter(temple =>
        Number(temple.dedicated.split(",")[0]) < 1900
    );

    const newTemples = temples.filter(temple =>
        Number(temple.dedicated.split(",")[0]) > 2000
    );

    const largeTemples = temples.filter(temple =>
        temple.area > 90000
    );

    const smallTemples = temples.filter(temple =>
        temple.area < 10000
    );


    const homeLink = document.querySelector("#all-temples")
    
    const oldTemplesLink = document.querySelector("#old-temples");

    const newTemplesLink = document.querySelector("#new-temples");

    const largeTemplesLink = document.querySelector("#large-temples");

    const smallTemplesLink = document.querySelector("#small-temples");


    homeLink.addEventListener("click", () => {

        CreateTempleCard(temples)

    });
    
    oldTemplesLink.addEventListener("click", () => {

        CreateTempleCard(oldTemples)

    });

    newTemplesLink.addEventListener("click", () => {

        CreateTempleCard(newTemples)

    });

    largeTemplesLink.addEventListener("click", () => {

        CreateTempleCard(largeTemples)

    });

    smallTemplesLink.addEventListener("click", () => {

        CreateTempleCard(smallTemples)

    });

