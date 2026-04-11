const express = require("express");
const mysql = require("mysql2");

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Create MySQL connection
const connection = mysql.createConnection({
  host: "localhost",
  user: "your-username",
  password: "your-password",
  database: "your-database-name",
});

connection.connect((err) => {
  if (err) {
    console.log("DB connection error:", err);
  } else {
    console.log("Database connected!");
  }
});

// ================== TABLES ==================

const product_table = `
CREATE TABLE IF NOT EXISTS product_table(
  product_id INT AUTO_INCREMENT PRIMARY KEY,
  product_url VARCHAR(300),
  product_name VARCHAR(200)
)`;

const Product_Description_table = `
CREATE TABLE IF NOT EXISTS Product_Description_table(
  Description_id INT AUTO_INCREMENT PRIMARY KEY,
  Product_id INT,
  Product_brief_description VARCHAR(2030),
  Product_description VARCHAR(2030),
  Product_img VARCHAR(2030),
  Product_link VARCHAR(2030),
  FOREIGN KEY (Product_id) REFERENCES product_table(product_id)
)`;

const Product_Price_table = `
CREATE TABLE IF NOT EXISTS Product_Price_table(
  Price_id INT AUTO_INCREMENT PRIMARY KEY,
  Product_id INT,
  Starting_price VARCHAR(200),
  Price_range VARCHAR(200),
  FOREIGN KEY (Product_id) REFERENCES product_table(product_id)
)`;

const User_table = `
CREATE TABLE IF NOT EXISTS User_table(
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  User_name VARCHAR(2030) NOT NULL,
  User_password VARCHAR(255) NOT NULL
)`;

const Orders_table = `
CREATE TABLE IF NOT EXISTS Orders_table(
  order_id INT AUTO_INCREMENT PRIMARY KEY,
  Product_id INT,
  user_id INT,
  FOREIGN KEY (Product_id) REFERENCES product_table(product_id),
  FOREIGN KEY (user_id) REFERENCES User_table(user_id)
)`;

// ================== CREATE TABLES ==================

connection.query(product_table, (err) => {
  if (err) console.log(err);
  else console.log("product_table created!");
});

connection.query(User_table, (err) => {
  if (err) console.log(err);
  else console.log("User_table created!");
});

connection.query(Product_Description_table, (err) => {
  if (err) console.log(err);
  else console.log("Product_Description_table created!");
});

connection.query(Product_Price_table, (err) => {
  if (err) console.log(err);
  else console.log("Product_Price_table created!");
});

connection.query(Orders_table, (err) => {
  if (err) console.log(err);
  else console.log("Orders_table created!");
});

// ================== INSERT ROUTE ==================

app.post("/inserte-app-info", (req, res) => {
  console.log("Form Data Received:", req.body);

  const {
    product_url,
    product_name,
    Product_brief_description,
    Product_description,
    Product_img,
    Product_link,
    Starting_price,
    Price_range,
    User_name,
    User_password,
  } = req.body;

  // 1. Insert product
  const insertProductQuery = `
    INSERT INTO product_table (product_url, product_name)
    VALUES (?, ?)
  `;

  connection.query(insertProductQuery, [product_url, product_name], (err, result) => {
    if (err) {
      console.error("Product insert failed:", err);
      return res.send("Error inserting product");
    }

    const productId = result.insertId;

    // 2. Insert description (FIXED TABLE NAME)
    const insertDescriptionQuery = `
      INSERT INTO Product_Description_table
      (Product_id, Product_brief_description, Product_description, Product_img, Product_link)
      VALUES (?, ?, ?, ?, ?)
    `;

    connection.query(
      insertDescriptionQuery,
      [productId, Product_brief_description, Product_description, Product_img, Product_link],
      (err) => {
        if (err) {
          console.error("Description insert failed:", err);
          return res.send("Error inserting description");
        }

        // 3. Insert price
        const insertPriceQuery = `
          INSERT INTO Product_Price_table
          (Product_id, Starting_price, Price_range)
          VALUES (?, ?, ?)
        `;

        connection.query(
          insertPriceQuery,
          [productId, Starting_price, Price_range],
          (err) => {
            if (err) {
              console.error("Price insert failed:", err);
              return res.send("Error inserting price");
            }

            // 4. Insert user
            const insertUserQuery = `
              INSERT INTO User_table (User_name, User_password)
              VALUES (?, ?)
            `;

            connection.query(insertUserQuery, [User_name, User_password], (err,result) => {
              if (err) {
                console.error("User insert failed:", err);
                return res.send("Error inserting user");
              }
              const orderId=result.insertId;
                const insertorder = `
          INSERT INTO orders_table
          (Product_id, user_id)
          VALUES (?,?)
        `;
        connection.query(insertorder,[productId,orderId])

              // ✅ SUCCESS
              res.send("All data inserted successfully!");
            });
          }
        );
      }
    );
  });
});

// ================== SERVER ==================

const PORT = 1234;
app.listen(PORT, (err) => {
  if (err) {
    console.log("Server error:", err);
  } else {
    console.log(`Server running on port ${PORT}`);
  }
});


