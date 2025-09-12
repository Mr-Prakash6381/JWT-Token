const express = require("express");
const bodyParser = require("body-parser");
const jwt = require("jsonwebtoken");
const cars = require("./cars.json");
const users = require("./users.json");
const TokenKey = "qsd3fg4fm5fgrr6vvckdfkgjj44";
const PORT = 3005;
const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.listen(PORT, () => console.log("Server Listening on PORT: ", PORT));

app.get("/", (req, res) => {
  res.status(200).json({ Message: "Welcome to JWT Token server ---" });
});

app.post("/login", (req, res) => {
  const user = users.find((user) => user.userName === req.body.userName);
  console.log(user);
  if (user) {
    if (user.password === req.body.password) {
      const token = jwt.sign({ UserID: user.Id }, TokenKey);
      res.status(200).json({ Token: token });
    } else {
      res.status(401).json({
        Message: "Password does not match. Please check your password.",
      });
    }
  } else {
    res.status(401).json({ Message: "User not found!" });
  }
});


const checkToken = (req, res, next) => {
  const token = req.headers["authorization"];

  if (!token) {
    return res.status(401).json({
      message: "User Authorization Denied - Token missing",
    });
  }

  jwt.verify(token, TokenKey, (err, decode) => {
    if (err) {
      console.log("Token verification error:", err);
      return res.status(401).json({ message: "User Authorization Denied" });
    }
    req.userData = { userID: decode.userID };
    next();
  });
};

app.get("/data", checkToken, (req, res) => {
  console.log(req.userID,req)

  const filtered = cars.filter((car) => car.userID === req.userData.userID);

  res.status(200).json({ data: filtered });
});
