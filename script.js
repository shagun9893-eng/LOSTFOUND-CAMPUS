const form = document.getElementById("lostForm");
const itemsList = document.getElementById("itemsList");
const searchBox = document.getElementById("searchBox");

let items = [];

try {
    items = JSON.parse(localStorage.getItem("items")) || [];
} catch (e) {
    localStorage.removeItem("items");
    items = [];
}

displayItems();

form.addEventListener("submit", function(e){

    e.preventDefault();

    const file = document.getElementById("image").files[0];
    const reader = new FileReader();

    reader.onload = function(){

        const item = {
            name: document.getElementById("itemName").value,
            location: document.getElementById("location").value,
            date: document.getElementById("date").value,
            contact: document.getElementById("contact").value,
            category: document.getElementById("category").value,
            status: document.getElementById("status").value,
            image: reader.result || "",
            claimStatus: "Open"
        };

        items.push(item);

        localStorage.setItem(
            "items",
            JSON.stringify(items)
        );

        checkMatch(item);

        displayItems();

        form.reset();
    };

    if(file){
        reader.readAsDataURL(file);
    } else {
        reader.onload();
    }

});

function checkMatch(newItem){

    const match = items.find(item =>

        item.name.toLowerCase() === newItem.name.toLowerCase()

        &&

        item.status !== newItem.status
    );

    if(match){

        alert(
            "Potential Match Found for: " +
            newItem.name
        );
    }
}

function displayItems(){

    itemsList.innerHTML = "";

    items.forEach((item,index)=>{

        itemsList.innerHTML += `

        <div class="item">

            <h3>${item.name}</h3>

            <p><b>Category:</b> ${item.category}</p>

            <p><b>Location:</b> ${item.location}</p>

            <p><b>Date:</b> ${item.date}</p>

            <p><b>Contact:</b> ${item.contact}</p>

            <p><b>Status:</b> ${item.status}</p>

            <p class="claimed">
                <b>Claim Status:</b>
                ${item.claimStatus}
            </p>

            ${
                item.image
                ?
                `<img src="${item.image}">`
                :
                ""
            }

            <br><br>

            <button onclick="claimItem(${index})">
                Claim Item
            </button>

            <button onclick="deleteItem(${index})">
                Delete
            </button>

        </div>

        `;
    });

}

function claimItem(index){

    items[index].claimStatus = "Claimed";

    localStorage.setItem(
        "items",
        JSON.stringify(items)
    );

    displayItems();

    alert("Item Claimed Successfully!");
}

function deleteItem(index){

    items.splice(index,1);

    localStorage.setItem(
        "items",
        JSON.stringify(items)
    );

    displayItems();
}

searchBox.addEventListener("keyup", function(){

    const text = searchBox.value.toLowerCase();

    const cards = document.querySelectorAll(".item");

    cards.forEach(card=>{

        if(card.innerText.toLowerCase().includes(text)){
            card.style.display="block";
        }
        else{
            card.style.display="none";
        }

    });

});