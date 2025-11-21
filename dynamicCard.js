// const posts = [
//     {
//         title : "This is title 1",
//         body : "Elitr duo sed et rebum at invidunt et et et, rebum labore dolor magna diam accusam, labore dolore amet sit."
//     },
//     {
//         title : "This is title 2",
//         body : "Elitr duo sed et rebum at invidunt et et et, rebum labore dolor magna diam accusam, labore dolore amet sit."
//     },
//     {
//         title : "This is title 3",
//         body : "Elitr duo sed et rebum at invidunt et et et, rebum labore dolor magna diam accusam, labore dolore amet sit."
//     },
//     {
//         title : "This is title 4",
//         body : "Elitr duo sed et rebum at invidunt et et et, rebum labore dolor magna diam accusam, labore dolore amet sit."
//     },
// ];

//<div class="post">
//<h4 class="post-title">post title 1</h4>
//<p class="post-body">post description 1</p>
//</div>

//FETCH DATA 
const fetchData = async (config) => {
    try {
        const res = await axios(config);
        return res.data;
    } catch (error) {
        throw Error("Data is not fetched");
    }
    
};

var postsElement = document.querySelector('.posts');

const loadAllData = async () =>{
    const posts = await fetchData("https://jsonplaceholder.typicode.com/posts");
    posts.map((post) => {
        const postElement = document.createElement("div");
        postElement.classList.add("post");
        postElement.innerHTML = `
            <h4 class="post-title">${post.title}</h4>
            <p class="post-body">${post.body}</p>
        `;
        postsElement.appendChild(postElement);
    });
};

loadAllData();