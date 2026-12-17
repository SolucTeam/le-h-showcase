export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="utf-8" />
    <title>LE H · Erreur</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <style>
      body { font: 16px/1.6 system-ui, -apple-system, sans-serif; background: #0b0605; color: #f7f5f2; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 30rem; width: 100%; text-align: center; }
      .logo { font-weight: 800; font-size: 1.5rem; letter-spacing: -0.04em; margin-bottom: 2rem; }
      .logo span { color: #ff932a; }
      h1 { font-size: 1.5rem; text-transform: uppercase; margin: 0 0 0.5rem; }
      p { color: rgba(247, 245, 242, 0.7); margin: 0 0 0.25rem; }
      .en { font-size: 0.875rem; color: rgba(247, 245, 242, 0.5); margin-bottom: 2rem; }
      .actions { display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap; }
      a, button { min-height: 44px; padding: 0 1.25rem; font: 700 12px/44px system-ui, sans-serif; text-transform: uppercase; letter-spacing: 0.2em; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
      .primary { background: #ff932a; color: #120a05; }
      .secondary { background: transparent; color: #f7f5f2; border-color: rgba(255, 255, 255, 0.2); }
      :focus-visible { outline: 2px solid #ff932a; outline-offset: 3px; }
    </style>
  </head>
  <body>
    <div class="card">
      <div class="logo">LE H<span>.</span></div>
      <h1>La page n'a pas pu se charger</h1>
      <p>Un problème est survenu de notre côté. Réessayez dans un instant.</p>
      <p class="en">Something went wrong on our end. Please try again.</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">Réessayer</button>
        <a class="secondary" href="/">Accueil</a>
      </div>
    </div>
  </body>
</html>`;
}
