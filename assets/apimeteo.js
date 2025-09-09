const clefApi = "48bba59f96537e80ca5d4c17584b32ca"

// document.getElementById("btnMeteo").addEventListener("click", async (e) => {
//     e.preventDefault();

//     const villeR = document.querySelector("#ville").value.trim();
//     if (villeR === "") {
//       alert('Le champ est vide.');
//       return; 
//     };

//     console.log(villeR);
    

//         try {
//             const resultats = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${villeR}&appid=${clefApi}&units=metric&lang=fr`);
//             const data = await resultats.json();
//             const container = document.querySelector("#resultatMeteo");
//             container.innerHTML = "";

//             const paragraphe = document.createElement("p");
//             paragraphe.textContent = `Il fait ${data.main.temp}°C à ${data.name}.`;
//             const paragraphe2 = document.createElement("p");
//             paragraphe2.innerHTML = `Le temps est ${data.weather[0].description}<br><img src="https://openweathermap.org/img/wn/${data.weather[0].icon}.png">`;
//             container.appendChild(paragraphe);
//             container.appendChild(paragraphe2);

//         } catch (erreur) {
//             console.error(erreur);
//             alert("Une erreur est survenue : " + erreur.message);
//         }
         
// });

// ! avec le onckick

async function obtenirMeteo() {
    // e.preventDefault();

    const villeR = document.querySelector("#ville").value.trim();
    if (villeR === "") {
      alert('Le champ est vide.');
      return; 
    };

    try {
            const resultats = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${villeR}&appid=${clefApi}&units=metric&lang=fr`);
            const data = await resultats.json();
            const container = document.querySelector("#resultatMeteo");
            container.innerHTML = "";

            const paragraphe = document.createElement("p");
            paragraphe.textContent = `Il fait ${data.main.temp}°C à ${data.name}.`;
            const paragraphe2 = document.createElement("p");
            paragraphe2.innerHTML = `Le temps est ${data.weather[0].description}<br><img src="https://openweathermap.org/img/wn/${data.weather[0].icon}.png">`;

            container.appendChild(paragraphe);
            container.appendChild(paragraphe2);

        } catch (erreur) {
            console.error(erreur);
            alert("Une erreur est survenue : " + erreur.message);
        }


};