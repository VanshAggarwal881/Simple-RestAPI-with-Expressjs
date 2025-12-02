import express from "express";
import users from "./MOCK_DATA.json" with { type: "json" };
import fs from "fs";

const app = express();
const PORT = 8000;

app.use(express.urlencoded({extended : false}))
app.use(express.json())

//ssr
app.get("/users", (req,res) => {
    const html = `
    <ul>
    ${users.map((user) => `<li>${user.first_name} </li>`).join("")}
    </ul>
    `
    return res.send(html)
})

//* routes for hybrid -- /api/...
// get all
app.get("/api/users", (req, res) => {
    // CUSTOM HEADER
    res.setHeader("key" , "value")
  return res.json(users);
});

// get single

app.get("/api/users/:id", (req, res) => {
    const id = Number(req.params.id)
    const user = users.find((user) => user.id === id)
    // console.log(user);
    return res.json(user);
});

// post

app.post("/api/users",(req,res) =>{
    const body = req.body
    // console.log(body);
    const newuser = {
        id : users.length + 1,
        ...body
    }

    users.push(newuser)

    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users, null, 2) , () => {
        return res.status(201).json({
    message: "User added successfully",
    user: newuser,
  });
    })
    
})

// delete
app.delete("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);

  const updatedUsers = users.filter((user) => user.id !== id);

  if (updatedUsers.length === users.length) {
    return res.status(404).json({ message: "User not found" });
  }

  // update array & file
  users.length = 0; // reset array in memory
  users.push(...updatedUsers);

  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users, null, 2), () => {
    return res.json({ message: "User deleted successfully" });
  });
});


// Patch

app.patch("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const updates = req.body;

  const user = users.find((user) => user.id === id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  // merge fields (only update the received fields)
  Object.assign(user, updates);

  // write to file
  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users, null, 2), () => {
    return res.json({
      message: "User updated successfully",
      user,
    });
  });
});



app.listen(PORT, () => console.log(`Server Started at ${PORT} Port No.`));
