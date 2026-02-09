// Sample topics data
const topics = [
  {
    title: "Artificial Intelligence",
    category: "ai",
    description:
      "AI is intelligence demonstrated by machines, especially computer systems.",
  },
  {
    title: "Python Programming",
    category: "technology",
    description:
      "Python is a high-level, interpreted programming language for general-purpose programming.",
  },
  {
    title: "World War II",
    category: "history",
    description:
      "WWII was a global war that lasted from 1939 to 1945 involving most of the world's nations.",
  },
  {
    title: "Renaissance Art",
    category: "art",
    description:
      "Renaissance art is the painting, sculpture and decorative arts of the period of European history known as the Renaissance.",
  },
  {
    title: "Quantum Physics",
    category: "science",
    description:
      "Quantum physics deals with physical phenomena at microscopic scales, where the action is on the order of the Planck constant.",
  },
  {
    title: "Shakespeare Literature",
    category: "literature",
    description:
      "William Shakespeare was an English playwright, widely regarded as the greatest writer in the English language.",
  },
  {
    title: "Japanese Culture",
    category: "culture",
    description:
      "Japanese culture encompasses traditional arts, festivals, food, and societal norms.",
  },
  {
    title: "Machine Learning",
    category: "ai",
    description:
      "Machine Learning is a subset of AI that allows systems to learn from data.",
  },
  {
    title: "Electric Vehicles",
    category: "technology",
    description:
      "EVs are vehicles that use electric motors for propulsion instead of internal combustion engines.",
  },
  {
    title: "Ancient Egypt",
    category: "history",
    description:
      "Ancient Egypt was a civilization of ancient North Africa, concentrated along the lower reaches of the Nile River.",
  },
  {
    title: "Space Exploration",
    category: "science",
    description:
      "Space exploration is the use of astronomy and space technologies to explore outer space.",
  },
  {
    title: "Impressionist Painting",
    category: "art",
    description:
      "Impressionism is a 19th-century art movement characterized by small, thin brush strokes and emphasis on light.",
  },
  {
    title: "Blockchain Technology",
    category: "technology",
    description:
      "Blockchain is a decentralized ledger of all transactions across a network.",
  },
  {
    title: "Greek Mythology",
    category: "history",
    description:
      "Greek mythology is the body of myths originally told by the ancient Greeks.",
  },
  {
    title: "AI in Healthcare",
    category: "ai",
    description:
      "AI helps diagnose diseases, predict outbreaks, and assist in personalized medicine.",
  },
  {
    title: "Modern Literature",
    category: "literature",
    description:
      "Modern literature reflects contemporary ideas, struggles, and artistic innovation.",
  },
  {
    title: "Indian Festivals",
    category: "culture",
    description:
      "Festivals like Diwali, Holi, and Eid are celebrated across India with joy and color.",
  },
  {
    title: "Genetics",
    category: "science",
    description:
      "Genetics is the study of genes, genetic variation, and heredity in living organisms.",
  },
  {
    title: "Cybersecurity",
    category: "technology",
    description:
      "Cybersecurity involves protecting computer systems and networks from information disclosure and attacks.",
  },
  {
    title: "Famous Sculptures",
    category: "art",
    description:
      "Sculptures like Michelangelo's David are iconic works of art.",
  },
];

// Generate cards
const container = document.getElementById("libraryContainer");

function displayCards(data) {
  container.innerHTML = "";
  data.forEach((topic) => {
    const card = document.createElement("div");
    card.className = "library-card";
    card.innerHTML = `
      <span>${topic.category.toUpperCase()}</span>
      <h2>${topic.title}</h2>
      <p>${topic.description}</p>
      <div class="card-buttons">
        <button>View</button>
        <button>Learn</button>
      </div>
    `;
    container.appendChild(card);
  });
}

// Initial display
displayCards(topics);

// Filter functionality
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

function filterTopics() {
  const searchTerm = searchInput.value.toLowerCase();
  const category = categoryFilter.value;
  const filtered = topics.filter((topic) => {
    return (
      (topic.title.toLowerCase().includes(searchTerm) ||
        topic.description.toLowerCase().includes(searchTerm)) &&
      (category === "all" || topic.category === category)
    );
  });
  displayCards(filtered);
}

searchInput.addEventListener("input", filterTopics);
categoryFilter.addEventListener("change", filterTopics);
