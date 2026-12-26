const express = require('express');
const path    = require('path');

const app = express();
app.disable('x-powered-by');
app.set('query parser', false);

// Nur der Ordner public wird ausgeliefert (siehe Dockerfile).
const PUBLIC_DIR = path.join(__dirname, 'public');
app.use('/website', express.static(PUBLIC_DIR));
app.use(express.static(PUBLIC_DIR));

app.use((req, res) => {
  res.status(404).send('<!DOCTYPE html><html lang="de"><meta charset="utf-8"><title>Seite nicht gefunden</title><p>Seite nicht gefunden. <a href="/">Zur Startseite</a></p></html>');
});

app.listen(3000);
