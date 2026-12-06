/* Configuration du site La Maison Grecque.
   Reservations : par telephone seulement pour l'instant.
   Quand le module de reservation en ligne sera pret, mettre RESERVATIONS_ENABLED a true et
   fournir window.LMG_openReservation(source) (ou charger le module dans #reservation-slot).
   Tant que la valeur est false, aucun element de reservation en ligne n'est affiche. */
window.LMG_CONFIG = {
  RESERVATIONS_ENABLED: false,
  RESERVATIONS_MODULE_URL: null,
  PHONE_TEL: "tel:+18198221711"
};
