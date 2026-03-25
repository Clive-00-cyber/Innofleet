const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// Connexion à MongoDB (la variable MONGODB_URI sera définie dans Azure)
const mongoUri = process.env.MONGODB_URI;
if (!mongoUri) {
  console.error('❌ La variable MONGODB_URI n’est pas définie');
  process.exit(1);
}

mongoose.connect(mongoUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Connecté à MongoDB (Cosmos DB)'))
.catch(err => {
  console.error('❌ Erreur de connexion à MongoDB :', err);
  process.exit(1);
});

// Servir les fichiers statiques du dossier "public"
app.use(express.static(path.join(__dirname, 'public')));

// Démarrage du serveur
app.listen(port, () => {
  console.log(`🚀 Serveur démarré sur le port ${port}`);
});