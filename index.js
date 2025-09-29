import express from "express";
import bodyParser from "body-parser";
import axios from "axios";

const app = express();
const port = 3000;

app.use(express.static("public"));

app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.render("index.ejs");
})

app.post("/submit", async (req, res) => {
    const subject = req.body["subject"];
    try {
        const response = await axios.get("https://api.artic.edu/api/v1/artworks/search?q="+subject+"&fields=id,title,image_id");
        const artworks = response.data;
        const dataLength = artworks.data.length;
        const randomIndex = Math.floor(Math.random() * (dataLength + 1));
        const imageID = (artworks.data)[randomIndex].image_id;
        const imgURL = artworks.config.iiif_url + "/" + imageID + "/full/843,/0/default.jpg";
        res.render("index.ejs", {artworkLink: imgURL});
    }
    catch (error) {
        console.error("Failed to make request:", error.message);
        const errorMessage = "That request could not be processed. Please try again with a different subject.";
        res.render("index.ejs", {errorMessage: errorMessage});
    }
});

app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});