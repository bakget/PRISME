// ===== Configuration de l'application (modifiable avec un éditeur de texte) =====
window.IEPP_CONFIG = {
  // Clé publique de l'administrateur : sert à vérifier que les codes sont authentiques. Ne la changez pas.
  ADMIN_PUBLIC_KEY: "BNuodYpL7Sfz0iQDuLzxvXISH4FdetilnY_95LoZIEayoCcblMRnE7DRv-cx-DKUqcYguZwK4FbNxVhbvThYewY",
  // Version de l'application. NE PAS MODIFIER À LA MAIN : elle est changée automatiquement à chaque fabrication (V2.0.1, V2.0.2…).
  APP_VERSION: "V2.0.0",
  // Adresse du fichier « annonce.json » publié par l'administrateur (mises à jour). Vide = annonces reçues seulement par collage du code.
  // Rempli automatiquement par la variable GitHub ANNOUNCE_URL lors de la fabrication.
  ANNOUNCE_URL: "",
  // Adresse (https) du serveur de synchronisation automatique services <-> IEPP (dossier sync-serveur). Vide = envoi par fichier seulement. Rempli par la variable GitHub SYNC_URL.
  SYNC_URL: "",
  // Coordonnées de l'administrateur qui reçoit les demandes de code (WhatsApp et e-mail).
  ADMIN_WHATSAPP: "+2250709134597",
  ADMIN_EMAIL: "bakayokosoualiho45@gmail.com",
  // Mention affichée au pied de l'application.
  DEVELOPER: { name: "BAKAYOKO SOUALIHO", phones: ["07 09 13 45 97", "05 46 15 40 67"], whatsapp: "07 09 13 45 97", email: "bakayokosoualiho45@gmail.com" },
  // Zone d'essai gratuit : ENABLED=false la coupe (à la fabrication) ; DAYS = durée par utilisateur ; END = date où la zone d'essai disparaît définitivement (fin 2027).
  TRIAL: { ENABLED: true, DAYS: 365, END: "2027-12-31" },
  MERCHANT: "BAK_DEV_APPLI",
  CURRENCY: "FCFA",
  PRICES: { service: { 1: 5000, 2: 10000 }, iepp: { 1: 10000, 2: 20000 } },
  PAYMENTS: [
    { id: "wave", name: "Wave", number: "07 09 13 45 97", link: "https://pay.wave.com/m/M_ci_RfQV3zI6zeuJ/c/ci/", amountParam: "amount" },
    { id: "om", name: "Orange Money", number: "07 09 13 45 97", link: "https://multi.app.orange-money.com/app/v1/kapptivate/qrcode/odyssee/?id=codgen1-e6cd4610e7f14a8f897e4bde1cdd4cdc&v=1", amountParam: "" },
    { id: "mtn", name: "MTN Money", number: "05 46 15 40 67", link: "", amountParam: "" }
  ]
};
