import express from "express";
import { Client } from "pg";
import session from "express-session";




const db = new Client({
  user: 'postgres',
  host: 'localhost',
  database: 'myproject',
  password: 'ray123',
  port: 5433,
})

db.connect();

const app = express();
const port = 3000;
app.set('view engine', 'hbs')
app.set('views', 'src/views')
app.use('/assets', express.static('src/assets'))
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.post("/project", handleproject)


app.use(
  session({
    secret: "secret123",
    resave: false,
    saveUninitialized: true,
  })
);


app.get("/home", (req, res) => {
    res.render("index")
});


app.get("/contact", (req, res) => {
    res.render("contact")
});


//GET
app.get("/project", authMiddleware, async (req, res) => {
  const result = await db.query(`
    SELECT 
      id,
      nama,
      TO_CHAR(mulai, 'DD Month YYYY') AS mulai,
      TO_CHAR(selesai, 'DD Month YYYY') AS selesai,
      deskripsi,
      teknologi,
      gambar
    FROM myproject
    ORDER BY id DESC
  `);

  res.render("project", { projects: result.rows});
});


//GET by id
//app.get("/detail/:id", async (req, res) => {
  //const { id } = req.params;

  //const query = `SELECT * FROM myproject WHERE id = $1`;
  //const result = await db.query(query, [id]);

  //res.render("detail", {
    //project: result.rows[0]
  //});
//});



//POST
async function handleproject(req, res){

      let { nama, mulai, selesai, deskripsi, gambar } = req.body

      let teknologi = req.body.teknologi;

    if (Array.isArray(teknologi)) {
     teknologi = teknologi.join(', ');
}



const query = `
  INSERT INTO myproject (nama, mulai, selesai, deskripsi, teknologi, gambar)
  VALUES ($1, $2, $3, $4, $5, $6)
`;

await db.query(query, [
  nama,
  mulai,
  selesai,
  deskripsi,
  teknologi,
  gambar
]);

res.redirect("/project");


}

// DELETE 
app.get("/project/delete/:id", async (req, res) => {

        const { id } = req.params;

        
        const query = `DELETE FROM myproject WHERE id = $1`;
        await db.query(query, [id]);

        res.redirect("/project");
});

//UPDATE
app.get("/project/edit/:id", async (req, res) => {
    const { id } = req.params;
    const result = await db.query(`SELECT * FROM myproject WHERE id = $1`, [id]);


    res.render("edit", { project: result.rows[0] });
});

app.post("/project/update/:id", async (req, res) => {
    const { id } = req.params;
    let { nama, mulai, selesai, deskripsi, teknologi, gambar } = req.body;

    
    if (Array.isArray(teknologi)) teknologi = teknologi.join(", ");

    await db.query(
        `UPDATE myproject
         SET nama=$1, mulai=$2, selesai=$3, deskripsi=$4, teknologi=$5, gambar=$6
         WHERE id=$7`,
        [nama, mulai, selesai, deskripsi, teknologi, gambar, id]
    );

    res.redirect("/project");
});

//register

app.get("/register", (req, res) => {
  res.render("register");
});
app.post("/register", async (req, res) => {
  const { name, email } = req.body;

  const query = `
    INSERT INTO users (name, email)
    VALUES ($1, $2)
  `;

  try {
    await db.query(query, [name, email]);
    res.redirect("/login");
  } catch (error) {
    res.send("Email sudah terdaftar!");
  }
});

//post
app.get("/login", (req, res) => {
  res.render("login");
});
app.post("/login", async (req, res) => {
  const { name, email } = req.body;

  const result = await db.query(
    "SELECT * FROM users WHERE name = $1 AND email = $2",
    [name, email]
  );

  if (result.rows.length === 0) {
    return res.send("User tidak ditemukan");
  }

  const user = result.rows[0];

  // simpan session
  req.session.user = {
    id: user.id,
    name: user.name,
    email: user.email,
  };

  res.redirect("/project");
});

//protect
function authMiddleware(req, res, next) {
  if (!req.session.user) {
    return res.redirect("/login");
  }
  next();
}



app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});