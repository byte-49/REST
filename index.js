//             = 1) npm init -y
//             = 2) npm install express
//             = 3) node index.js
//             = 4) npm install -g nodemon
//             = 5) npm index.js
// to run this = 6) nodemon index.js

const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const methodOverride = require("method-override");

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

let posts = [
  {
    id: uuidv4(),
    username: "rohan",
    content: "i love coding",
  },
  {
    id: uuidv4(),
    username: "ram",
    content: "hard working is important to achive success",
  },
  {
    id: uuidv4(),
    username: "suraj",
    content: "i got selected for my 1st internship!",
  },
];

app.get("/posts", (req, res) => {
  res.render("index.ejs", { posts });
});

app.get("/posts/new", (req, res) => {
  res.render("new.ejs");
});

app.post("/posts", (req, res) => {
  const { username, content } = req.body;
  let id = uuidv4();
  posts.push({ id, username, content });
  res.redirect("/posts"); // redirect to show updated posts
});

app.get("/posts/:id", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => p.id === id);

  if (post) {
    res.render("show.ejs", { post });
  } else {
    res.send("Post not found!");
  }
});

app.patch("/posts/:id", (req, res) => {
  let { id } = req.params;
  let newContent = req.body.content;
   let post = posts.find((p) => p.id === id);
  post.content = newContent;
  console.log(post);
  res.send("patch request working");
});


app.get("/posts/:id/edit", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => p.id === id);

  if (post) {
    res.render("edit.ejs", { post });
  } else {
    res.send("Post not found!");
  }
});


app.delete("/posts/:id", (req, res) => {
  let { id } = req.params;
  posts = posts.filter((p) => p.id !== id); // <-- update the original posts array
  res.redirect("/posts"); // redirect to updated posts page
});


app.listen(port, () => {
  console.log("listening to port : 8080");
});
