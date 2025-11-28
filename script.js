

const usp = new URLSearchParams(window.location.search);
const pages = Number(usp.get("page")) || 1;

async function load() {
    const response = await fetch("https://rickandmortyapi.com/api/character?page=" + pages);
    const json = await response.json();


    for(let i = 0; i < json.results.length; i++){
    
        let name = json.results[i].name;
        let status = json.results[i].status;
        let gender = json.results[i].gender;
        let type = json.results[i].type;

        const col = document.createElement("div");
        col.classList = "col-12 col-md-6 col-lg-3 my-3";

        const card = document.createElement("div");
        card.classList = "card h-100";
        card.style.border = "2px solid black";
        

        const img = document.createElement("img");
        img.classList("card-img-top w-100");
        img.setAttribute("src", json.results[i].image);

        const cardbody = document.createElement("div");
        cardbody.classList("card-body d-flex flex-column");

        const h5 = document.createElement("h5");
        h5.classList("card-title text-center");
        h5.innerHTML = name;

        const ul = document.createElement("ul");
        ul.classList("list-group");

        const li1 = document.createElement("li");
        const li2 = document.createElement("li");
        const li3 = document.createElement("li");

        li1.textContent = status;
        li2.textContent = gender;
        li3.textContent = type;


}


}
load();