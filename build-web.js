// Monta o site do Farmacom com as chaves guardadas nos segredos do GitHub
const fs = require("fs");
fs.rmSync("site", { recursive: true, force: true });
fs.mkdirSync("site");
for (const f of ["index.html", "manifest.webmanifest", "firebase-messaging-sw.js", "icon.png", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "icon-maskable-512.png", "d3.min.js"])
  fs.copyFileSync(f, "site/" + f);
fs.copyFileSync("node_modules/@supabase/supabase-js/dist/umd/supabase.js", "site/supabase.js");
// landing page pública (o painel continua na raiz)
fs.mkdirSync("site/inicio", { recursive: true });
fs.copyFileSync("inicio/index.html", "site/inicio/index.html");
// aceita o trecho do Firebase do jeito que o console mostra (const firebaseConfig = {...})
function lerObjeto(txt) {
  txt = (txt || "").trim();
  if (!txt) return null;
  // se colaram o trecho inteiro do console, pega só o objeto depois de "firebaseConfig ="
  const m = txt.match(/firebaseConfig\s*=\s*(\{[\s\S]*?\})/);
  if (m) txt = m[1];
  const a = txt.indexOf("{"), b = txt.lastIndexOf("}");
  if (a < 0 || b < a) return null;
  return Function('"use strict";return (' + txt.slice(a, b + 1) + ")")();
}
const firebase = lerObjeto(process.env.FIREBASE_WEB);
const cfg = {
  url: "https://jcgekpjikmmbhcnhuiqk.supabase.co",
  anon: (process.env.ANON || "").trim(),
  firebase,
  vapid: (process.env.VAPID || "").trim() || null,
  versao: "web." + (process.env.VERSAO || "dev"),
};
fs.writeFileSync("site/config.js", "self.FARMACOM=" + JSON.stringify(cfg) + ";");
fs.writeFileSync("site/.nojekyll", "");
console.log("site pronto · chave:", cfg.anon ? "ok" : "FALTANDO", "· firebase:", firebase ? "ok" : "faltando", "· vapid:", cfg.vapid ? "ok" : "faltando");
