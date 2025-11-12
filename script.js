let form = document.querySelector("form");
let uname = document.querySelector("#name");
let role = document.querySelector("#role");
let bio = document.querySelector("#bio");
let img = document.querySelector("#img");

let cardsDiv = document.querySelector("#cards")


let usrManager = {
    users: [],
    init: function () {
        form.addEventListener("submit", this.submitForm.bind(this));
        cardsDiv.addEventListener("click", this.removeCard.bind(this))

        if (this.users.length === 0) {
            this.defaultCard();
        }
    },
    submitForm: function (e) {
        e.preventDefault();
        this.addUser();
    },
    addUser: function () {
        this.users.push({
            uname: uname.value,
            role: role.value,
            bio: bio.value,
            img: img.value
        })

        form.reset()

        this.renderUI();
    },
    renderUI: function () {
        cardsDiv.innerHTML = "";
        for (let user of this.users) {
            const card = document.createElement("div");
            card.classList.add("card");

            const img = document.createElement("img");
            img.src = user.img;
            img.alt = user.uname;

            const name = document.createElement("h4");
            name.textContent = user.uname;

            const role = document.createElement("p");
            role.textContent = user.role;

            const bio = document.createElement("p");
            bio.textContent = user.bio;

            const removeBtn = document.createElement("button");
            removeBtn.textContent = "Remove";

            // Append elements to card
            card.append(img, name, role, bio, removeBtn);

            // Add to container
            cardsDiv.appendChild(card);
        }
    },
    removeCard: function (e) {
        if (e.target.nodeName === "BUTTON") {
            cardsDiv.removeChild(e.target.parentNode)
        }

        this.removeUser(e.target.parentNode.childNodes[1].textContent)
    },
    removeUser: function (key) {
        this.users = this.users.filter((el) => el.uname != key)
        console.log(this.users)

        if (this.users.length === 0) {
            this.defaultCard();
        }
    },
    defaultCard: function () {
        let noCards = document.createElement("div");
        noCards.className = "no-cards";

        let heading = document.createElement("h2");
        heading.textContent = "No card to show";

        noCards.appendChild(heading);
        cardsDiv.appendChild(noCards);
    }
}

usrManager.init()