// ===========================
// DATA
// ===========================

const coreItems = [
 "Antique Cuirass","Athena's Shield","Berserker's Fury","Blade Armor","Blade of Despair",
 "Blade of the Heptaseas","Blood Wings","Brute Force Breastplate","Clock of Destiny",
 "Concentrated Energy","Corrosion Scythe","Cursed Helmet","Demon Hunter Sword","Divine Glaive",
 "Dominance Ice","Enchanted Talisman","Endless Battle","Feather of Heaven",
 "Fleeting Time","Genius Wand","Glowing Wand","Golden Staff",
 "Guardian Helmet","Haas's Claws","Holy Crystal","Hunter Strike",
 "Immortality","Lightning Truncheon","Malefic Roar","Oracle",
 "Queen's Wings","Radiant Armor","Rose Gold Meteor","Sea Halberd",
 "Thunder Belt","Twilight Armor","War Axe","Wind of Nature",
 "Windtalker","Winter Crown"
];

const boots = [
 "Arcane Boots","Demon Boots","Magic Boots",
 "Rapid Boots","Swift Boots","Tough Boots","Warrior Boots"
];

// ===========================
// HELPER
// ===========================

function shuffle(array) {
    return [...array].sort(() => 0.5 - Math.random());
}

// ===========================
// GACHA SYSTEM
// ===========================

function startGacha() {

    const includeBoots = document.getElementById("includeBoots").checked;
    const resultDiv = document.getElementById("result");
    resultDiv.innerHTML = "";

    let rollingInterval;
    let duration = 1500; // 1.5 detik
    let intervalSpeed = 100;

    // Tampilkan rolling dummy
    rollingInterval = setInterval(() => {
        resultDiv.innerHTML = "";

        for (let i = 0; i < 6; i++) {
            const div = document.createElement("div");
            div.className = "card";
            div.textContent = coreItems[Math.floor(Math.random() * coreItems.length)];
            resultDiv.appendChild(div);
        }

    }, intervalSpeed);

    // Stop rolling dan tampilkan hasil final
    setTimeout(() => {
        clearInterval(rollingInterval);

        let finalBuild = [];

        if (includeBoots) {
            const randomBoot = shuffle(boots)[0];
            finalBuild.push(randomBoot);
            finalBuild = finalBuild.concat(shuffle(coreItems).slice(0, 5));
        } else {
            finalBuild = shuffle(coreItems).slice(0, 6);
        }

        resultDiv.innerHTML = "";

        finalBuild.forEach(item => {
            const div = document.createElement("div");
            div.className = "card final";
            div.textContent = item;
            resultDiv.appendChild(div);
        });

    }, duration);
}