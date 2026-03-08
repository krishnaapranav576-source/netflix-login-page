const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const user = {
  email: "pk@gmail.com",
  password: "123"
};


app.post("/login", (req, res) => {

  const { email, password } = req.body;

  if (email === user.email && password === user.password) {

    return res.json({
      success: true,
      message: "Login successful"
    });

  } else {

    return res.status(401).json({
      success: false,
      message: "Invalid email or password"
    });

  }

});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});