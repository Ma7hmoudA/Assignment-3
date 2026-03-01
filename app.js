require("dotenv").config();
const express = require("express");
const exphbs = require("express-handlebars");
const business = require("./business");

const app = express();

app.use(express.urlencoded({ extended: false }));

app.engine("handlebars", exphbs.engine());
app.set("view engine", "handlebars");

app.get("/", async (req, res) => {
  const employees = await business.getEmployees();
  res.render("home", { employees });
});

app.get("/employee/:id", async (req, res) => {
  const id = req.params.id;
  const data = await business.getEmployeeDetails(id);
  res.render("details", data);
});

app.get("/edit/:id", async (req, res) => {
  const id = req.params.id;
  const employee = await business.getEmployeeById(id);

  if (!employee) {
    res.send("Employee not found");
    return;
  }

  res.render("edit", { employee });
});

app.post("/edit/:id", async (req, res) => {
  const id = req.params.id;
  const name = req.body.name.trim();
  const phone = req.body.phone.trim();

  const ok = await business.updateEmployee(id, name, phone);

  if (!ok) {
    res.send("Validation failed");
    return;
  }

  res.redirect("/");
});

app.listen(8000, () => {
  console.log("Server running on http://localhost:8000");
});