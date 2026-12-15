const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
const client = new MongoClient("mongodb://localhost:27017");

app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

let users;
let feedbackCollection;
let contactCollection;


// START SERVER

async function start() {

    await client.connect();

    console.log("MongoDB connected!");

    const db = client.db("nitore_classes");

    users = db.collection("users");
    feedbackCollection = db.collection("feedback");
    contactCollection = db.collection("contact");

    app.listen(3000, () => {
        console.log("Server running at http://localhost:3000");
    });
}


// REGISTER

app.post("/register", async (req, res) => {

    try {

        const existingUser = await users.findOne({
            userid: req.body.userId
        });

        if (existingUser) {

            res.send(`
                <script>
                    alert("User ID already exists!");
                    window.location.href = "/register.html";
                </script>
            `);

            return;
        }

        const newUser = {
            role: req.body.role,
            name: req.body.name,
            class: req.body.class,
            userid: req.body.userId,
            password: req.body.password
        };

        await users.insertOne(newUser);

        res.send(`
            <script>
                alert("Registration successful! Please login.");
                window.location.href = "/login.html";
            </script>
        `);

    } catch (error) {

        console.log(error);
        res.send("Registration failed.");

    }

});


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


// STUDENT FEEDBACK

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


// CONTACT FORM

app.post("/contact", async (req, res) => {

    try {

        const contact = {
            name: req.body.name,
            email: req.body.email,
            subject: req.body.subject,
            message: req.body.message,
            date: new Date()
        };

        await contactCollection.insertOne(contact);

        res.send(`
            <script>
                alert("Message sent successfully!");
                window.location.href = "/contact.html";
            </script>
        `);

    } catch (error) {

        console.log(error);
        res.send("Message could not be sent.");

    }

});


start();