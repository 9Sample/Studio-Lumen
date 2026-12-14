/* Configuration publique de Projet 01.
   Ce fichier est visible par tout le monde : n'y mettez JAMAIS de secret
   (pas de clé secrète WHOOP, pas de clé « service_role » Supabase).
   L'URL Supabase et la clé « anon » sont publiques par conception :
   la sécurité repose sur les règles RLS de la base (voir supabase/schema.sql). */
window.LUMEN_CONFIG = {
  version: '0.2.0',
  // Étape 5 du guide : coller ici l'URL et la clé anon du projet Supabase. Vide = mode démo.
  supabaseUrl: '',
  supabaseAnonKey: '',
  // Les données restent fictives tant que ce drapeau est vrai.
  useMockData: true
};
