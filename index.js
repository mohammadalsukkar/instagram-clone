const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "./images/avatar-vangogh.jpg",
        post: "./images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21492
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "./images/avatar-courbet.jpg",
        post: "./images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 12502
    },
        {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "./images/avatar-ducreux.jpg",
        post: "./images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 15137
    }
]

function createPost(post, index) {
        return `<section class="post">
                <div class="post-header">
                    <img class="post-avatar" src="${post.avatar}">
                    <div class="name-address-container">
                        <p class="post-name">${post.name}</p>
                        <address class="post-address">${post.location}</address>
                    </div>
                </div>
                <div class="post-content">
                    <img src="${post.post}" class="post-content-img" alt="post by ${post.name}">
                </div>
                <div class="post-likes">
                    <div class="like-comment-dm-logo-container">
                        <button class="like-btn" data-index="${index}" aria-label="Like" aria-pressed="${Boolean(post.liked)}">
                            <img class="like-comment-dm-logo"
                            src="${post.liked ? "./images/like-red.svg" : "./images/like.svg"}" alt="">
                        </button>
                        <img src="./images/comment.svg" class="like-comment-dm-logo" alt="comment logo">
                        <img src="./images/share.svg" class="like-comment-dm-logo" alt="share logo">
                    </div>
                    <p class="likes-count">${post.likes.toLocaleString()}</p>
                    <p class="caption"><span class="username">${post.username}</span> ${post.comment}</p>
                </div>
            </section>`
}

const main = document.querySelector("main")

function renderPosts() {
    main.innerHTML = posts.map(createPost).join("")
}

main.addEventListener("click", function (event) {
    const likeBtn = event.target.closest(".like-btn")
    if (!likeBtn) return

    const post = posts[likeBtn.dataset.index]
    post.liked = !post.liked
    post.likes += post.liked ? 1 : -1

    renderPosts()
})


renderPosts()