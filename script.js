
const items = [
    { name: "Blade of Despair", img: "https://static.wikia.nocookie.net/mobile-legends/images/5/59/Blade_of_Despair.png" },
    { name: "Endless Battle", img: "https://static.wikia.nocookie.net/mobile-legends/images/1/19/Endless_Battle.png" },
    { name: "Berserker's Fury", img: "https://static.wikia.nocookie.net/mobile-legends/images/2/28/Berserker%27s_Fury.png" },
    { name: "Malefic Roar", img: "https://static.wikia.nocookie.net/mobile-legends/images/0/02/Malefic_Roar.png" },
    { name: "Demon Hunter Sword", img: "https://static.wikia.nocookie.net/mobile-legends/images/4/4d/Demon_Hunter_Sword.png" },
    { name: "Immortality", img: "https://static.wikia.nocookie.net/mobile-legends/images/2/2c/Immortality.png" },
    { name: "Athena's Shield", img: "https://static.wikia.nocookie.net/mobile-legends/images/7/7c/Athena%27s_Shield.png" },
    { name: "Holy Crystal", img: "https://static.wikia.nocookie.net/mobile-legends/images/e/e1/Holy_Crystal.png" },
    { name: "Divine Glaive", img: "https://static.wikia.nocookie.net/mobile-legends/images/f/f8/Divine_Glaive.png" },
    { name: "Winter Truncheon", img: "https://static.wikia.nocookie.net/mobile-legends/images/3/3f/Winter_Truncheon.png" }
];

function randomizeItems() {
    let shuffled = [...items].sort(() => 0.5 - Math.random());
    let selected = shuffled.slice(0, 6);

    const resultDiv = document.getElementById("result");
    resultDiv.innerHTML = "";

    selected.forEach(item => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <h3>${item.name}</h3>
        `;
        resultDiv.appendChild(card);
    });
}

function resetItems() {
    document.getElementById("result").innerHTML = "";
}
