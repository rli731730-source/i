let posts =
JSON.parse(localStorage.getItem("posts")) || [];

renderPosts();

function createPost(){

    const content =
    document.getElementById("content").value;

    if(content.trim()===""){
        return;
    }

    const post = {

        id: Date.now(),

        user: "游客",

        content: content,

        likes: 0,

        comments: []

    };

    posts.unshift(post);

    savePosts();

    renderPosts();

    document.getElementById("content").value = "";

}

function renderPosts(){

    const container =
    document.getElementById("posts");

    container.innerHTML = "";

    posts.forEach(post=>{

        const div =
        document.createElement("div");

        div.className = "post";

        div.innerHTML = `
        
        <div class="post-header">
            ${post.user}
        </div>

        <div class="post-content">
            ${post.content}
        </div>

        <div class="actions">

            <button
            class="action-btn"
            onclick="likePost(${post.id})">
                👍 ${post.likes}
            </button>

            <button
            class="action-btn"
            onclick="commentPost(${post.id})">
                评论
            </button>

            <button
            class="action-btn"
            onclick="deletePost(${post.id})">
                删除
            </button>

        </div>

        <div>

            ${post.comments.map(comment=>`
            
            <div class="comment">
                ${comment}
            </div>

            `).join("")}

        </div>
        
        `;

        container.appendChild(div);

    });

}

function likePost(id){

    const post =
    posts.find(p=>p.id===id);

    post.likes++;

    savePosts();

    renderPosts();

}

function commentPost(id){

    const text =
    prompt("请输入评论");

    if(!text) return;

    const post =
    posts.find(p=>p.id===id);

    post.comments.push(text);

    savePosts();

    renderPosts();

}

function deletePost(id){

    posts =
    posts.filter(post=>post.id!==id);

    savePosts();

    renderPosts();

}

function savePosts(){

    localStorage.setItem(
        "posts",
        JSON.stringify(posts)
    );

}

function searchPost(){

    const keyword =
    document
    .getElementById("search")
    .value
    .toLowerCase();

    const allPosts =
    document.querySelectorAll(".post");

    allPosts.forEach(post=>{

        if(
            post.innerText
            .toLowerCase()
            .includes(keyword)
        ){
            post.style.display="block";
        }
        else{
            post.style.display="none";
        }

    });

}