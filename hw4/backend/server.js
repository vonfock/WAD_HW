require('dotenv').config();
const express = require('express');
const pool = require('./database');
const cors = require('cors')
const port = process.env.PORT || 3000;
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const secret = process.env.JWT_SECRET; // secret key for signing the JWT token (set in .env)

const app = express();

app.use(cors());

//The express.json() function is a built-in middleware function in Express. 
//It parses incoming requests with JSON payloads and is based on body-parser.
app.use(express.json());

const authenticate = (req, res, next) => {
    try {
        const token = req.headers.authorization.split(' ')[1];
        jwt.verify(token, secret);
        next();
    } catch (err) {
        res.status(401).json({ error: "Not authenticated" });
    }
};

//"async and await make promises easier to write"
// async makes a function return a Promise
// The keyword async before a function makes the function return a promise.
// Syntax:  "async(req, res) => {}"
// await makes a function wait for a Promise
// The await keyword can only be used inside an async function.
// The await keyword makes the function pause the execution and wait for a resolved promise before it continues
// Syntax:  "async(req, res) => {let value = await promise}"


app.post('/api/posts', authenticate, async(req, res) => {
    try {
        const post = req.body;
        const newpost = await pool.query(
            "INSERT INTO posttable(body) VALUES ($1) RETURNING *", [post.body]
        );
        res.json(newpost.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// Task 2
app.get('/api/posts', authenticate, async(req, res) => {
    try {
        console.log("get posts request has arrived");
        const posts = await pool.query(
            "SELECT * FROM posttable"
        );
        res.json(posts.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: err.message });
    }
});


// Task 3
app.get('/api/posts/:id', authenticate, async(req, res) => {
    try {
        console.log("get a post with route parameter  request has arrived");
        // The req.params property is an object containing properties mapped to the named route "parameters". 
        // For example, if you have the route /posts/:id, then the "id" property is available as req.params.id.
        const { id } = req.params; // assigning all route "parameters" to the id "object"
        const posts = await pool.query( // pool.query runs a single query on the database.
            //$1 is mapped to the first element of { id } (which is just the value of id). 
            "SELECT * FROM posttable WHERE id = $1", [id]
        );
        if (posts.rows.length === 0) {
            return res.status(404).json({ error: "Post not found" });
        }
        res.json(posts.rows[0]); // we already know that the row array contains a single element, and here we are trying to access it
        // The res.json() function sends a JSON response. 
        // This method sends a response (with the correct content-type) that is the parameter converted to a JSON string using the JSON.stringify() method.
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: err.message });
    }
}); 

// Task 4
app.put('/api/posts/:id', authenticate, async(req, res) => {
    try {
        const { id } = req.params;
        await pool.query("UPDATE posttable SET body = $1 WHERE id = $2", [req.body.body, id]);
        res.json({ message: "Post updated" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Task 5
app.delete('/api/posts/:id', authenticate, async(req, res) => {
    try {
        await pool.query("DELETE FROM posttable WHERE id = $1", [req.params.id]);
        res.json({ message: "Post deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/posts', authenticate, async(req, res) => {
    try {
        await pool.query("DELETE FROM posttable");
        res.json({ message: "All posts deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/auth/signup', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password || typeof email !== 'string' || typeof password !== 'string'
            || !email.trim() || !password.trim()) {
            return res.status(400).json({ error: "Email and password are required" });
        }
        const existing = await pool.query("SELECT id FROM users WHERE email = $1", [email]);
        if (existing.rows.length > 0) {
            return res.status(400).json({ error: "User already exists" });
        }
        const hash = await bcrypt.hash(password, 10);
        const user = await pool.query(
            "INSERT INTO users(email, password) VALUES ($1, $2) RETURNING id", [email, hash]
        );
        res.json({ token: jwt.sign({ id: user.rows[0].id }, secret) });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
        if (user.rows.length === 0 || !(await bcrypt.compare(password, user.rows[0].password))) {
            return res.status(401).json({ error: "Wrong email or password" });
        }
        res.json({ token: jwt.sign({ id: user.rows[0].id }, secret) });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(port, () => {
    console.log("Server is listening to port " + port)
});