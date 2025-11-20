// server.js

// Importe Express
const express = require('express');
const app = express();
const port = 3000;

// Configure EJS comme moteur de template
app.set('view engine', 'ejs');
// Configure l'emplacement des fichiers statiques (CSS)
app.use(express.static('public'));

// --- Middleware Personnalisé ---
const checkWorkingHours = (req, res, next) => {
  const date = new Date();
  const dayOfWeek = date.getDay(); // 0 = Dimanche, 1 = Lundi, ..., 6 = Samedi
  const hour = date.getHours();     // Heure (0-23)

  // Vérifie si c'est entre lundi (1) et vendredi (5) ET entre 9h et 17h
  if (dayOfWeek >= 1 && dayOfWeek <= 5 && hour >= 9 && hour < 17) {
    next(); // Poursuit vers les routes (heures de travail)
  } else {
    // Redirige ou affiche un message si hors des heures de travail
    res.render('closed'); 
  }
};

// --- Applique le Middleware à toutes les requêtes ---
app.use(checkWorkingHours);

// ... Les routes seront ajoutées ici à l'Étape 3 ...

// Démarrage du serveur
app.listen(port, () => {
  console.log(`Serveur en cours d'exécution sur http://localhost:${port}`);
});

// server.js (suite)

// Route pour la page d'accueil
app.get('/', (req, res) => {
  res.render('home');
});

// Route pour la page Nos services
app.get('/services', (req, res) => {
  res.render('services');
});

// Route pour la page Nous contacter
app.get('/contact', (req, res) => {
  res.render('contact');
});

// ... Le démarrage du serveur suit ...