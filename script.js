const schemes = [
  {
    name: "Pradhan Mantri Jan Dhan Yojana",
    description: "Provides financial services like savings, deposit accounts, remittance, insurance, and pension.",
    category: "All"
  },
  {
    name: "Stand-Up India",
    description: "Promotes entrepreneurship among SC/ST and women entrepreneurs.",
    category: "Women"
  },
  {
    name: "PM-KISAN",
    description: "Income support of ₹6000/year to all eligible farmer families.",
    category: "Farmers"
  },
  {
    name: "Skill India Mission",
    description: "Trains youth in industry-relevant skills for better employability.",
    category: "Youth"
  },
  {
    name: "Beti Bachao Beti Padhao",
    description: "Aims to generate awareness and improve the efficiency of welfare services for girls.",
    category: "Women"
  },
  {
    name: "MUDRA Yojana",
    description: "Provides loans up to ₹10 lakhs to small/micro enterprises.",
    category: "All"
  }
];

const container = document.getElementById("schemeContainer");
const searchInput = document.getElementById("searchInput");

function renderSchemes(list) {
  container.innerHTML = "";
  list.forEach(scheme => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${scheme.name}</h3>
      <p>${scheme.description}</p>
      <span class="tag ${scheme.category}">${scheme.category}</span>
    `;
    container.appendChild(card);
  });
}

function filterSchemes(category) {
  if (category === "All") {
    renderSchemes(schemes);
  } else {
    const filtered = schemes.filter(s => s.category === category);
    renderSchemes(filtered);
  }
}

searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase();
  const filtered = schemes.filter(s =>
    s.name.toLowerCase().includes(keyword) || s.description.toLowerCase().includes(keyword)
  );
  renderSchemes(filtered);
});

renderSchemes(schemes);
