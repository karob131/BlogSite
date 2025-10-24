import express from "express";
import path from "path";
import bodyParser from "body-parser";

import { fileURLToPath } from "url";

const app = express();
const port = 3000;
let latestPost = "";
let postDate = "";
let allPosts =[];
let allDates = [];

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// tell Express to serve static files from the "public" folder
app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json()); 


// set EJS as the view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


app.get("/",(req,res) =>{
  console.log(allDates);
  console.log(allPosts);
  res.render('index.ejs', {allDates, allPosts})
})

app.post("/submit",(req,res) => { 
  latestPost = req.body["latestPost"];
  const d = new Date();
  let postDate = d.toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
  allPosts.unshift(latestPost);
  allDates.unshift(postDate);

  // res.render('index.ejs', {latestPost: `${latestPost}`})
  console.log(allPosts);
  console.log(allDates);
  res.redirect("/");
})

app.post("/edit",(req,res) => { 
  const index = parseInt(req.body.index);
  latestPost = req.body["latestPost"];
  const d = new Date();

  let postDate = d.toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
  if (!isNaN(index)) {
    allPosts[index] = latestPost;
    allDates[index] = postDate;
  }
  res.redirect("/");
  // console.log("allPosts:", allPosts);
})

app.post("/delete",(req,res) => { 
    const index = parseInt(req.body.index);
    if (!isNaN(index)) {
      allPosts.splice(index, 1);
      allDates.splice(index, 1);
    }
  res.redirect("/");
})



app.get("/AboutUs", (req,res) => {
  res.render('aboutUs.ejs');
})

app.get("/ContactUs", (req,res) => {
  res.render('contactUs.ejs');
})

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});