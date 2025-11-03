"user strict";

const URL = `http://fbrc.esy.es/DWWM22053/Api/api.php/users`;
//recupère le tableau tbody html
const table = document.getElementById("userTable");

getListUsers(URL);

const user1 = {
    id: 1,
    nom: "MBOCK",
    prenom: "Martine",
    email: "martine@gmail.com"
};
    addUser(URL, user1);


    // MES FONCTIONS 

    //Récupérer la liste des utilisateurs
    function getListUsers(url) {
        let requestOptions = {
            method: "GET" // par défaut
        };
    
        
        fetch(url, requestOptions)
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
                    row.style.backgroundColor = "red";
                    table.appendChild(row); 
                });
            })
            .catch(function (error) {
                console.log("La requête GET a échoué : ", error);
            });
    
    }
    //créer un nouveau utilisateur
    function addUser(url, user) {
        let requestOptions = {
            method: "POST",
            body: JSON.stringify(user)
        };

        fetch(url, requestOptions)
            .then((response) => response.text())
            .then((data) => {
                console.log("La requête POST a abouti avec la réponse JSON : ", data);
                return data;
            })
            .catch((error) => {
                console.log("La requête POST a échoué : ", error);
                return -1;
            });
    }
    
    
        

        

         