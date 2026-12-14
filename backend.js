/* Client backend de Projet 01.
   Un seul point d'entrée entre l'interface et le serveur. Aujourd'hui : mode démo, rien n'est envoyé.
   Demain : Supabase (authentification, base de données, fonctions WHOOP).
   Règles : aucun secret ici, aucune donnée de santé envoyée sans consentement explicite. */
(function () {
  const C = window.LUMEN_CONFIG || {};
  const configured = !!(C.supabaseUrl && C.supabaseAnonKey);
  const fn = name => `${C.supabaseUrl}/functions/v1/${name}`;

  async function call(name, { method = 'POST', body, token } = {}) {
    if (!configured) throw new Error('backend-not-configured');
    const r = await fetch(fn(name), {
      method,
      headers: {
        'Content-Type': 'application/json',
        apikey: C.supabaseAnonKey,
        Authorization: `Bearer ${token || C.supabaseAnonKey}`
      },
      body: body ? JSON.stringify(body) : undefined
    });
    if (!r.ok) throw new Error(`backend-${r.status}`);
    return r.json();
  }

  window.LumenBackend = {
    configured,
    mode: configured && !C.useMockData ? 'live' : 'demo',

    /* WHOOP : la connexion passe par le serveur (OAuth). Le navigateur ne voit jamais le secret client. */
    whoop: {
      async connect(session) {
        // Renvoie l'URL d'autorisation WHOOP générée côté serveur, puis redirige.
        const { authorizeUrl } = await call('whoop-connect', { token: session?.access_token, body: { returnTo: location.href } });
        location.href = authorizeUrl;
      },
      sync: session => call('whoop-sync', { token: session?.access_token }),
      disconnect: session => call('whoop-sync', { token: session?.access_token, body: { action: 'disconnect' } })
    },

    /* Profil et paramètres : synchronisés quand Supabase sera branché (table profiles / settings). */
    async saveProfile(_profile) { if (!configured) return { ok: true, local: true }; /* TODO v0.3 : upsert via supabase-js */ return { ok: true }; }
  };
})();
