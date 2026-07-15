// ===========================
// NEKO ZONE V2
// PART 1
// ===========================

// Elements

const profileBtn = document.querySelector(".profile-btn");
const registerModal = document.getElementById("registerModal");

const createPostBtn = document.querySelector(".create-post");
const postModal = document.getElementById("postModal");

const publishBtn = document.getElementById("publishBtn");

const postsContainer = document.getElementById("posts");

// ===========================
// REGISTER MODAL
// ===========================

profileBtn.addEventListener("click",(e)=>{

e.preventDefault();

registerModal.style.display="flex";

});

registerModal.addEventListener("click",(e)=>{

if(e.target===registerModal){

registerModal.style.display="none";

}

});

// ===========================
// CREATE POST MODAL
// ===========================

createPostBtn.addEventListener("click",(e)=>{

e.preventDefault();

postModal.style.display="flex";

});

postModal.addEventListener("click",(e)=>{

if(e.target===postModal){

postModal.style.display="none";

}

});

// ===========================
// CREATE POST
// ===========================

publishBtn.addEventListener("click",()=>{

const title=document.getElementById("postTitle").value.trim();

const category=document.getElementById("category").value;

const content=document.getElementById("postContent").value.trim();

if(title==="" || content===""){

alert("Please fill all fields.");

return;

}

const post=document.createElement("div");

post.className="post";

post.innerHTML=`

<span class="post-category">

${category}

</span>

<h2>

${title}

</h2>

<p>

${content}

</p>

<div class="post-actions">

<button class="like-btn">

<span class="material-icons-outlined">

favorite_border

</span>

<span class="like-count">

0

</span>

</button>

<button class="comment-btn">

<span class="material-icons-outlined">

chat_bubble_outline

</span>

<span class="comment-count">

0

</span>

</button>

<button class="delete-btn">

<span class="material-icons-outlined">

delete

</span>

</button>

</div>

<div class="comments">

<div class="comment-box">

<input
type="text"
class="comment-input"
placeholder="Write a comment...">

<button class="send-comment">

Post

</button>

</div>

<div class="comment-list"></div>

</div>

`;

postsContainer.prepend(post);

// ===========================
// LIKE
// ===========================

const likeBtn = post.querySelector(".like-btn");
const likeIcon = likeBtn.querySelector(".material-icons-outlined");
const likeCount = post.querySelector(".like-count");

let liked = false;
let likes = 0;

likeBtn.addEventListener("click",()=>{

    if(!liked){

        liked = true;
        likes++;

        likeIcon.textContent = "favorite";

        likeBtn.classList.add("active");

    }else{

        liked = false;
        likes--;

        likeIcon.textContent = "favorite_border";

        likeBtn.classList.remove("active");

    }

    likeCount.textContent = likes;

});

// ===========================
// COMMENTS
// ===========================

const commentBtn = post.querySelector(".comment-btn");

const comments = post.querySelector(".comments");

const commentInput = post.querySelector(".comment-input");

const sendComment = post.querySelector(".send-comment");

const commentList = post.querySelector(".comment-list");

const commentCount = post.querySelector(".comment-count");

let totalComments = 0;

commentBtn.addEventListener("click",()=>{

    if(comments.style.display==="block"){

        comments.style.display="none";

    }else{

        comments.style.display="block";

    }

});

sendComment.addEventListener("click",()=>{

    const text = commentInput.value.trim();

    if(text==="") return;

    const comment = document.createElement("div");

    comment.className="comment";

    comment.innerHTML=`

<div class="comment-user">

<span class="material-icons-outlined">

account_circle

</span>

<span>You</span>

</div>

<div class="comment-text">

${text}

</div>

`;

    commentList.appendChild(comment);

    totalComments++;

    commentCount.textContent = totalComments;

    commentInput.value="";

});

// ===========================
// DELETE
// ===========================

const deleteBtn = post.querySelector(".delete-btn");

deleteBtn.addEventListener("click",()=>{

    if(confirm("Delete this post?")){

        post.remove();

    }

});

// ===========================
// RESET
// ===========================

document.getElementById("postTitle").value="";

document.getElementById("postContent").value="";

document.getElementById("category").selectedIndex=0;

postModal.style.display="none";

});