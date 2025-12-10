

const usp = new URLSearchParams(window.location.search);
const pages = Number(usp.get("page")) || 1;

async function load(){
    try{
        const response = await fetch("https://rickandmortyapi.com/api/character");

        if(!response.ok){
            throw new Error("Error: " + response.status);
        };

        const json = await response.json();
        

       const torzs = document.getElementById("torzs");

        const results = json.results;
        for(let i = 0; i < results.length; i++){
            const tr = document.createElement("tr");

            const td1 = document.createElement("td");
            const td2 = document.createElement("td");
            const td3 = document.createElement("td");
            const td4 = document.createElement("td");

            td1.textContent = results[i].name;
            tr.appendChild(td1);
            torzs.appendChild(tr);

        }

        const tr2 = document.createElement("tr");
        const td2 = document.createElement("td");
        td2.textContent = results.length;
        console.log(results.length);

        tr2.appendChild(td2);
        torzs.appendChild(tr2);
          
            


     
    } catch(error){
        console.error("API call error ", error);
    }
}
load();