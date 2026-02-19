let posts = JSON.parse(localStorage.getItem("bananaPosts")) || [];

function savePosts() {
    localStorage.setItem("bananaPosts", JSON.stringify(posts));
}

function renderPosts() {
    const blog = document.getElementById("blogPosts");
    if (!blog) return;

    blog.innerHTML = "";

    posts.forEach((post, index) => {
        const randomRotation = Math.floor(Math.random() * 40 - 20);

        const postContainer = document.createElement("div");
        postContainer.className = "post";

        postContainer.innerHTML = `
            <img src="${post.sticker}" class="sticker" style="transform: rotate(${randomRotation}deg);">
            <h2>${post.title}</h2>
            <p>${post.content}</p>
            ${post.image ? `<img src="${post.image}">` : ""}
            <div>
                <input type="text" placeholder="Leave a sweet comment 🍭">
                <button onclick="addComment(${index}, this)">Add</button>
                <div>
                    ${post.comments.map(c => `<div class="comment">${c}</div>`).join("")}
                </div>
            </div>
        `;

        blog.prepend(postContainer);
    });
}

function addPost() {
    const title = document.getElementById("titleInput").value;
    const image = document.getElementById("imageInput").value;
    const content = document.getElementById("contentInput").value;
    const sticker = document.getElementById("stickerInput").value;

    if (!title || !content) return;

    posts.push({
        title,
        image,
        content,
        sticker,
        comments: []
    });

    savePosts();
    renderPosts();

    titleInput.value = "";
    imageInput.value = "";
    contentInput.value = "";
}

function addComment(index, button) {
    const input = button.previousElementSibling;
    if (!input.value.trim()) return;

    posts[index].comments.push(input.value);
    savePosts();
    renderPosts();
}

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

renderPosts();

/* MAIL */

const mailFacts = [
    { front: "🍌 Greetings from Banana Land!", back: "Bananas glow blue under black light." },
    { front: "🌈 Sparkle Delivery!", back: "Cows have best friends." },
    { front: "🚀 Space Stamp!", back: "There are more trees than stars in the Milky Way." }
];

const stamps = [
    "stamps/star-stamp.png",
    "stamps/banana-stamp.png",
    "stamps/heart-stamp.png",
    "stamps/rainbow-stamp.png"
];

function renderMail() {
    const container = document.getElementById("mailContainer");
    if (!container) return;

    mailFacts.forEach(fact => {
        const randomStamp = stamps[Math.floor(Math.random() * stamps.length)];
        const rotation = Math.floor(Math.random() * 40 - 20);

        const card = document.createElement("div");
        card.className = "postcard";

        card.innerHTML = `
            <div class="postcard-inner">
                <div class="postcard-front">
                    ${fact.front}
                    <img src="${randomStamp}" class="stamp" style="transform: rotate(${rotation}deg);">
                </div>
                <div class="postcard-back">
                    ${fact.back}
                </div>
            </div>
        `;

        card.addEventListener("click", () => {
            card.classList.toggle("flipped");
        });

        container.appendChild(card);
    });
}

renderMail();

/* DAILY */

const facts = [
    "Bananas are berries, but strawberries aren't!",
    "Octopuses have three hearts!",
    "Honey never spoils.",
    "Sloths can hold their breath longer than dolphins."
];

function generateFact() {
    const factBox = document.getElementById("dailyFact");
    if (!factBox) return;

    const randomFact = facts[Math.floor(Math.random() * facts.length)];
    factBox.textContent = randomFact;
}

generateFact();
