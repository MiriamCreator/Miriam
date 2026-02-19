// script.js

// Function to toggle dark mode
function toggleDarkMode() {
    const body = document.body;
    body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', body.classList.contains('dark-mode'));
}

// Check for saved preferences
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}

// Function to render blog posts
function renderBlogPosts(posts) {
    const blogContainer = document.getElementById('blog');
    blogContainer.innerHTML = '';
    posts.forEach(post => {
        const postElement = document.createElement('div');
        postElement.className = 'blog-post';
        postElement.innerHTML = `<h2>${post.title}</h2><p>${post.content}</p>`;
        blogContainer.appendChild(postElement);
    });
}

// Function to render mail/postcard
function renderPostcard(message) {
    const postcardContainer = document.getElementById('postcard');
    postcardContainer.innerHTML = `<div class='postcard'>${message}</div>`;
}

// Function to display daily facts
function displayDailyFacts(facts) {
    const factContainer = document.getElementById('facts');
    const randomFact = facts[Math.floor(Math.random() * facts.length)];
    factContainer.innerHTML = `<p>${randomFact}</p>`;
}

// Example usage:
const blogPosts = [
    { title: "Banana Benefits", content: "Bananas are rich in potassium and fiber." },
    { title: "Fun Facts about Bananas", content: "Did you know bananas float in water?" }
];

const facts = [
    'Banana is a berry.',
    'Bananas are high in vitamins and minerals.',
    'There are over 1000 varieties of bananas worldwide.'
];

renderBlogPosts(blogPosts);
displayDailyFacts(facts);