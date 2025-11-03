"use strict";
const URL = `http://fbrc.esy.es/DWWM22053/Api/api.php/users`;
//recupère le tableau tbody html
const table = document.getElementById("userTable");

getListUsers(URL);

    // MES FONCTIONS 

    //Récupérer la liste des utilisateurs
    function getListUsers(URL) {
        let requestOptions = {
            method: "GET" // par défaut
        };
    
        
        fetch(URL, requestOptions)
            .then((response) => response.json())
            .then(function (data) {
                console.log("données reçues: " ,data);
                
                table.innerHTML = "";
                //on ajoute une ligne pour chaque utilisateur
                data.users.records.forEach(user => {
                    const row = document.createElement("tr");
                    row.innerHTML = `
                    <td>${user[0]}</td>
                    <td>${user[1]}</td>
                    <td>${user[2]}</td>
                    <td>${user[3]}</td`
                    ;
                    row.style.backgroundColor ="yellow";
                    table.appendChild(row); 
                });
            })
            .catch(function (error) {
                console.log("La requête GET a échoué : ", error);
            });
    
    }