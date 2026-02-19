const express = require("express");
const bodyParser = require("body-parser");
const adminRoutes = require("./routes/admin");
const shopRoutes = require("./routes/shop");

const app = express();

app.use("/admin", adminRoutes);
app.use(shopRoutes);
app.use(bodyParser.urlencoded());

app.use("/users", (req, res, next) => {
  console.log("first middleware");
  res.send("<ul><li>User 1</li><li>User 2</li></ul>");
});

app.use((req, res, next) => {
  res.status(404).send("<h1>Page Not Found</h1>");
});

app.listen(3000);

// const server = http.createServer((req, res) => {
//   const url = req.url;
//   const method = req.method;
//   if (url === "/") {
//     res.write("<html>");
//     res.write("<head><title>Enter Message</title><head>");
//     res.write(
//       '<body><form action="/message" method="POST"><input type="text" name="message"><button type="submit">Send</button></form></body>',
//     );
//     res.write("</html>");
//     return res.end();
//   }
//   if (url === "/message" && method === "POST") {
//     const body = [];
//     req.on("data", (chunk) => {
//       body.push(chunk);
//     });
//     req.on("end", () => {
//       const parsedBody = Buffer.concat(body).toString();
//       const message = parsedBody.split("=")[1];
//       fs.writeFileSync("message.txt", message, (err) => {
//         if (err) {
//           console.error("Error writing file:", err);
//         }
//         res.statusCode = 302;
//         res.setHeader("Location", "/");
//         return res.end();
//       });
//       console.log(parsedBody);
//     });
//   }
//   res.setHeader("Content-Type", "text/html");
//   res.write("<html>");
//   res.write("<head><title>My First Page</title><head>");
//   res.write("<body><h1>Hello from my Node.js Server!</h1></body>");
//   res.write("</html>");
//   res.end();
// });

// server.listen(3000);
