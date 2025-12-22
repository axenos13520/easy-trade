import express from "express";
import cors from "cors";
import pg from "pg";
import dotenv from "dotenv";
import argon2 from "argon2";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";

dotenv.config();

const pool = new pg.Pool({
    host: "localhost",
    database: "easy_trade",
    user: process.env.DB_USR,
    password: process.env.DB_PWD,
    max: 20,
    maxLifetimeSeconds: 60,
    connectionTimeoutMillis: 2000,
    idleTimeoutMillis: 30000,
});

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

app.get("/users", async (_, res) => {
    const sqlRes = await pool.query("SELECT id, name, fullname FROM users");

    res.json(sqlRes.rows);
});

app.delete("/users", async (req, res) => {
    const sqlRes = await pool.query("DELETE FROM users WHERE id = $1", [
        req.query["id"] || -1,
    ]);

    res.json({
        message:
            sqlRes.rowCount === 0
                ? "User doesn't exist"
                : "User deleted successfully",
    });
});

const validatePassword = (value: string) => value.length > 7;

app.post("/users", async (req, res) => {
    const pwd = req.body["pwd"] || "";

    if (!validatePassword(pwd)) {
        res.status(400).json({ error: "Invalid password" });
        return;
    }

    if ([req.body["name"], req.body["fullname"]].includes(undefined)) {
        res.status(400).json({ error: "Invalid parameters" });
        return;
    }

    const hash = await argon2.hash(pwd);

    let failed = false;

    await pool
        .query(
            "INSERT INTO users (name, fullname, pwd_hash) VALUES ($1, $2, $3)",
            [req.body["name"], req.body["fullname"], hash],
        )
        .catch((err: Error) => {
            failed = true;

            if (err.message.includes("duplicate"))
                res.status(400).json({ error: "Username already exists" });
        });

    if (!failed) res.json({ message: "User created successfully" });
});

app.put("/users", async (req, res) => {
    if ([req.body["id"], req.body["fullname"]].includes(undefined)) {
        res.status(400).json({ error: "Invalid parameters" });
        return;
    }

    if (req.body["pwd"] !== undefined) {
        if (!validatePassword(req.body["pwd"])) {
            res.status(400).json({ error: "Invalid password" });
            return;
        }

        const hash = await argon2.hash(req.body["pwd"]);

        pool.query(
            "UPDATE users SET fullname = $1, pwd_hash = $2 WHERE id = $3",
            [req.body["fullname"], hash, req.body["id"]],
        );
    } else {
        pool.query("UPDATE users SET fullname = $1 WHERE id = $2", [
            req.body["fullname"],
            req.body["id"],
        ]);
    }

    res.json({ message: "User updated successfully" });
});

const verifyToken = (req: Request) => {
    // @ts-ignore
    const token = req.cookies["session_token"];

    if (process.env.JWT_SECRET === undefined) return undefined;

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        return decoded;
    } catch (err) {
        return undefined;
    }
};

app.post("/users/login", async (req, res) => {
    const authInfo = req.headers["authorization"]?.split(" ");

    if (authInfo === undefined) {
        res.status(401).json({
            error: "Unauthorized",
        });

        return;
    }

    const cred = Buffer.from(authInfo[1], "base64").toString("utf-8");
    const semicolonIndex = cred.indexOf(":");

    const user = cred.substring(0, semicolonIndex);
    const pwd = cred.substring(semicolonIndex + 1);

    const sqlRes = await pool.query(
        "SELECT id, fullname, pwd_hash FROM users WHERE name = $1",
        [user],
    );

    if (sqlRes.rows.length === 0) {
        res.status(401).json({
            error: "User not found",
        });

        return;
    }

    const userInfo = sqlRes.rows[0];

    const verified = await argon2.verify(userInfo["pwd_hash"], pwd);

    if (!verified) {
        res.status(401).json({
            error: "Wrong password",
        });

        return;
    }

    const payload = {
        userId: userInfo["id"],
        fullname: userInfo["fullname"],
    };

    if (process.env.JWT_SECRET === undefined) {
        res.status(500).send();
        return;
    }

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: "30d",
    });

    res.cookie("session_token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: 30 * 86400000,
        path: "/",
        partitioned: true,
    });

    res.json({
        message: "Login successful",
    });
});

app.post("/users/logout", (_, res) => {
    res.cookie("session_token", "", {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: 0,
        path: "/",
        partitioned: true,
    });

    res.json({
        message: "Logout successful",
    });
});

app.get("/users/verify", (req, res) => {
    //@ts-ignore
    const decoded = verifyToken(req);

    if (decoded === undefined) {
        res.status(401).json({
            error: "Invalid token",
        });

        return;
    }

    res.json({
        userId: decoded["userId"],
        fullname: decoded["fullname"],
    });
});

app.listen(3000, () => console.log("Server started on port 3000"));
