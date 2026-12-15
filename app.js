const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
const client = new MongoClient("mongodb://localhost:27017");

app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

let users;
let feedbackCollection;

async function start() {

    await client.connect();

    console.log("MongoDB connected!");

    const db = client.db("nitore_classes");

    users = db.collection("users");
    feedbackCollection = db.collection("feedback");

    app.listen(3000, () => {
        console.log("Server running at http://localhost:3000");
    });
}


// LOGIN

app.post("/login", async (req, res) => {

    try {

        const user = await users.findOne({
            role: req.body.role,
            userid: req.body.userId,
            password: req.body.password
        });

        if (user) {

            if (req.body.role === "student") {

                const name = encodeURIComponent(user.name || "Student");
                const studentClass = encodeURIComponent(user.class || "10");
                const studentId = encodeURIComponent(user.userid);

                res.redirect(
                    `/student-dashboard.html?name=${name}&class=${studentClass}&id=${studentId}`
                );

            } else {

                res.redirect("/faculty-dashboard.html");

            }

        } else {

            res.send(
                "<script>alert('Wrong User ID or Password'); history.back();</script>"
            );

        }

    } catch (error) {

        console.log(error);
        res.send("Database connection error");

    }

});


// FEEDBACK

app.post("/feedback", async (req, res) => {

    try {

        const feedback = {
            name: req.body.name,
            message: req.body.message,
            date: new Date()
        };

        await feedbackCollection.insertOne(feedback);

        res.send(`
            <script>
                alert("Feedback submitted successfully!");
                window.location.href = "/student-dashboard.html";
            </script>
        `);

    } catch (error) {

        console.log(error);
        res.send("Feedback could not be submitted.");

    }

});


start();