
var express = require("express");
var { MongoClient } = require("mongodb");

var app = express();

var client = new MongoClient(process.env.MONGODB_URI);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(__dirname));

var users;
var feedbackCollection;
var contactCollection;


// START SERVER

async function start() {
    try {
        await client.connect();

        console.log("MongoDB connected!");

        var db = client.db("nitore_classes");

        users = db.collection("users");
        feedbackCollection = db.collection("feedback");
        contactCollection = db.collection("contact");

        app.listen(process.env.PORT || 3000, "0.0.0.0", function () {
            console.log("Server running");
        });

    } catch (error) {
        console.log("Server startup error:", error);
    }
}


// REGISTER

app.post("/register", async function (req, res) {
    try {
        var existingUser = await users.findOne({
            userid: req.body.userId
        });

        if (existingUser) {
            return res.send(`
                <script>
                    alert("User ID already exists!");
                    window.location.href = "/register.html";
                </script>
            `);
        }

        var newUser = {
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

app.post("/login", async function (req, res) {
    try {
        var user = await users.findOne({
            role: req.body.role,
            userid: req.body.userId,
            password: req.body.password
        });

        if (user) {
            if (req.body.role === "student") {
                var name = encodeURIComponent(user.name || "Student");
                var studentClass = encodeURIComponent(user.class || "10");
                var studentId = encodeURIComponent(user.userid);

                res.redirect(
                    "/student-dashboard.html?name=" + name +
                    "&class=" + studentClass +
                    "&id=" + studentId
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

app.post("/feedback", async function (req, res) {
    try {
        var feedback = {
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

app.post("/contact", async function (req, res) {
    try {
        var contact = {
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


// START APPLICATION

start();
