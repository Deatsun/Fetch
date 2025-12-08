

const usp = new URLSearchParams(window.location.search);
const pages = Number(usp.get("page")) || 1;

async function load() {
    try{
        const response = await fetch("https://rickandmortyapi.com/api/character");

        if(!response.ok){
            throw new Error("Error: " + response.status);
        }

        const data = await response.json();
        console.log(data);





        

    } catch (error){
        console.error("API call error", error);
    }
    
}
load();