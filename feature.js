
const features = [
    {
        name: "Easy to Use",
        description: "Simple and user-friendly design."
    },
    {
        name: "Fast Performance",
        description: "Quick loading and smooth experience."
    },
    {
        name: "Mobile Friendly",
        description: "Works on mobile, tablet and desktop."
    },
    {
        name: "Modern Design",
        description: "Clean and attractive interface."
    }
];

const featureContainer = document.getElementById("features");

features.forEach(feature => {
    const card = document.createElement("div");

    card.innerHTML = `
        <h3>${feature.name}</h3>
        <p>${feature.description}</p>
    `;

    featureContainer.appendChild(card);
});
