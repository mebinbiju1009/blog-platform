const express = require("express");

const app = express();
app.use(express.json());

let posts = [
  {
    id: 1,
    title: "My First Blog",
    content: "Welcome to my blog!",
    comments: ["Great post!"]
  }
];

app.get("/", (req, res) => {
  res.send(`
  <!DOCTYPE html>
  <html>
  <head>
    <title>Blog Platform</title>
    <style>
      body{
        font-family:Arial;
        max-width:900px;
        margin:auto;
        padding:20px;
        background:#f4f4f4;
      }

      .post{
        background:white;
        padding:15px;
        margin:15px 0;
        border-radius:8px;
      }

      input,textarea{
        width:100%;
        padding:8px;
        margin:5px 0;
      }

      button{
        padding:8px 12px;
        margin-top:5px;
      }
    </style>
  </head>
  <body>

    <h1>Blog Platform</h1>

    <h2>Create Blog Post</h2>

    <input id="title" placeholder="Blog Title">

    <textarea id="content"
      placeholder="Write your blog..."
      rows="4"></textarea>

    <button onclick="addPost()">
      Publish
    </button>

    <hr>

    <div id="posts"></div>

<script>

function loadPosts(){

fetch('/posts')
.then(res=>res.json())
.then(data=>{

document.getElementById('posts').innerHTML =
data.map(post => \`

<div class="post">

<h2>\${post.title}</h2>

<p>\${post.content}</p>

<h4>Comments</h4>

\${post.comments.map(c =>
'<p>• '+c+'</p>').join('')}

<input
id="comment-\${post.id}"
placeholder="Add comment">

<button
onclick="addComment(\${post.id})">
Comment
</button>

<button
onclick="deletePost(\${post.id})">
Delete
</button>

</div>

\`).join('');

});

}

function addPost(){

const title =
document.getElementById('title').value;

const content =
document.getElementById('content').value;

fetch('/posts',{
method:'POST',
headers:{
'Content-Type':'application/json'
},
body:JSON.stringify({
title,
content
})
})
.then(()=>{
loadPosts();

document.getElementById('title').value='';
document.getElementById('content').value='';
});

}

function addComment(id){

const comment =
document.getElementById(
'comment-'+id
).value;

fetch('/comments/'+id,{
method:'POST',
headers:{
'Content-Type':'application/json'
},
body:JSON.stringify({
comment
})
})
.then(()=>loadPosts());

}

function deletePost(id){

fetch('/posts/'+id,{
method:'DELETE'
})
.then(()=>loadPosts());

}

loadPosts();

</script>

  </body>
  </html>
  `);
});

// Get Posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// Create Post
app.post("/posts", (req, res) => {

  const post = {
    id: Date.now(),
    title: req.body.title,
    content: req.body.content,
    comments: []
  };

  posts.push(post);

  res.json(post);
});

// Delete Post
app.delete("/posts/:id", (req, res) => {

  posts = posts.filter(
    p => p.id != req.params.id
  );

  res.json({
    message: "Post deleted"
  });
});

// Add Comment
app.post("/comments/:id", (req, res) => {

  const post = posts.find(
    p => p.id == req.params.id
  );

  if(post){
    post.comments.push(
      req.body.comment
    );
  }

  res.json({
    message: "Comment added"
  });
});

app.listen(3000, () => {
  console.log(
    "Server running at http://localhost:3000"
  );
});