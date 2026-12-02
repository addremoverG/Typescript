import express from "express";

(async (): Promise<void> => {
  // console.log("Hello World");
  // console.log(process.env.test);
  const app = express();
  const port = 3000;

  app.use("/img", express.static("img"));
  app.use("/css", express.static("css"));

  app.get("/", (req, res) => {
    // res.send("Hello World!");
    res.send(`
      <!doctype html>
      <html lang="en">
        <head>
          <meta charset="utf-8">
          <title>ExpressJS TypeScript starter template</title>
          <link rel="stylesheet" href="/css/styles.css">
        </head>
        <body>
          <div class="main-content">
            <header style="background-color: pink;">
              <img src="/img/1.png" alt="Logo" width="600" height="150">
            </header>

            <nav class="horizontal-nav">
              <a href="/contact">Kontakt</a>
              <a href="#about">Mapka</a>
              <a href="#services">Historia firmy</a>
              <a href="/board">Zarząd firmy</a>
              <a href="#contact">Piszą o nas</a>
              <a href="#contact">Oferta</a>
              <a href="#contact">Certyfikat</a>
              <a href="#contact">Prezentacja firmy</a>
            </nav>

            <main class="content-grid">
              <div class="map-column">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4897.606070531051!2d21.52425240115486!3d52.13790428785389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471f2d010529afc3%3A0x20cc7434158f38f4!2sKluki!5e0!3m2!1sen!2spl!4v1796138433044!5m2!1sen!2spl"
                  title="Mapa lokalizacji"
                  width="600"
                  height="450"
                  style="border: 0;"
                  allowfullscreen
                  loading="lazy"
                  referrerpolicy="strict-origin-when-cross-origin"
                ></iframe>
              </div>

              <div class="info-column">
                <h2>Contact Information</h2>
                <p>Address: Example Street 123, Warsaw</p>
                <p>Phone: +48 123 456 789</p>
                <p>Opening hours: Mon - Fri, 9:00 - 17:00</p>
              </div>
            </main>

            <footer style="background-color: #f2f2f2; padding: 10px;">
              <p>Kontakt do administratora strony: <a href="#contact">admin</a> Gości #licznik</p>
            </footer>

            <form action="/cred" method="get">
              <input type="text" id="fname" name="fname" value="John"><br>
              <input type="text" id="lname" name="lname" value="Doe"><br>
              <input type="submit" value="Submit">
            </form>
          </div>
        </body>
      </html>
    `);
  });

  app.get("/contact", (req, res) => {
    res.send(`
      <!doctype html>
      <html lang="en">
        <head>
          <meta charset="utf-8">
          <title>Moja firma: kontakt</title>
          <link rel="stylesheet" href="/css/styles.css">
        </head>
        <body>
          <div class="main-content">
            <h1>Kontakt</h1>
            <p>Address: Example Street 123, Warsaw</p>
            <p>Phone: +48 123 456 789</p>
            <p>Opening hours: Mon - Fri, 9:00 - 17:00</p>
            <p><a href="/">Wróć na stronę główną</a></p>
          </div>
        </body>
      </html>
      `);
  });

  app.get("/board", (req, res) => {
    res.send(`
      <!doctype html>
      <html lang="en">
        <head>
          <meta charset="utf-8">
          <title>Moja firma: zarząd firmy</title>
          <link rel="stylesheet" href="/css/styles.css">
        </head>
        <body>
          <div class="main-content">
            <h1>Zarząd firmy</h1>

            <div class="management">
              <figure>
                <img src="/img/3.png" alt="Szef" width="350" height="350">
                <figcaption>Szef</figcaption>
              </figure>

              <figure>
                <img src="/img/4.jpeg" alt="Szefowa">
                <figcaption>Szefowa</figcaption>
              </figure>
            </div>

            <p><a href="/">Wróć na stronę główną</a></p>
          </div>
        </body>
      </html>
      `);
  });

  app.get("/cred", (req, res) => {
    const { fname, lname } = req.query;
    res.send(`
      <!doctype html>
        <html lang="en">
          <head>
            <meta charset="utf-8">
            <title>Second page</title>
            <style>  #main-content {text-align: center;} h1 {text-decoration: underline; text-decoration-color: red;}</style>
          </head>
          <body>
            <div id="main-content">
              <h1>Credentials</h1>
              <p>Name: ${fname}</p>
              <p>Surname: ${lname}</p>
            </div>
          <p><a href="/">Wróć na stronę główną</a></p>
          </body>
        </html>
      `);
  });

  app.listen(port, () => {
    console.log(`Example app is listening on port ${port}`);
  });
})().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  // process.exit(1);
});
