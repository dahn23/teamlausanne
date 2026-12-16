// Socle commun : client Supabase + helpers d'accès, partagés par toutes les pages.
// Version FIGÉE et en UN SEUL fichier (16.11.2026). « supabase-js@2 » renvoyait vers la dernière version,
// puis chargeait une dizaine de petits modules l'un après l'autre : 5 allers-retours réseau de plus à
// chaque ouverture, sensibles surtout au téléphone. Un fichier versionné se garde aussi un an en cache.
// Pour monter de version : changer le numéro ici ET dans le <link rel="modulepreload"> des pages.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.119.0/es2022/supabase-js.bundle.mjs";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js";

export const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export const STAFF_ROLES = ["superadmin", "admin", "secretaire", "head_coach", "senior_coach", "coach", "coach_physique", "moniteur"];
export const ADMIN_ROLES = ["superadmin", "admin", "secretaire"];
// Tous les rôles qui ouvrent la console (staff élargi : coachs, profs, mental, officiels…).
export const CONSOLE_ROLES = ["superadmin", "admin", "secretaire", "head_coach", "coach", "coach_physique", "moniteur", "prof", "coach_mental", "organisateur", "responsable", "affichage", "gz_lecture"];

export async function getSession() {
  const { data } = await sb.auth.getSession();
  return data.session;
}

// MES rôles uniquement : filtrés sur mon user_id. (Sans ce filtre, un admin — autorisé par la RLS à lire
// les accès de tout le monde — « héritait » à l'écran des rôles de tous les utilisateurs, superadmin compris.)
export async function myRoles() {
  const session = await getSession();
  const uid = session?.user?.id;
  if (!uid) return [];
  const { data } = await sb.from("user_roles").select("role").eq("user_id", uid);
  return (data || []).map((r) => r.role);
}

export const hasAny = (roles, allowed) => roles.some((r) => allowed.includes(r));

// Destination après connexion selon le rôle : staff → console, sinon → espace membre.
// « console » est réécrit vers admin.html par Netlify (l'URL affichée reste /console).
export function landingFor(roles) {
  if (!hasAny(roles || [], CONSOLE_ROLES)) return "espace.html";
  // Staff qui est AUSSI joueur ou parent : on rouvre le dernier espace utilisé (bouton de bascule en haut de page).
  return lastSpace() === "espace" ? "espace.html" : "/console";
}
// Responsable d'un tournoi GameZone non clôturé : pas de rôle d'accès, mais la console lui est ouverte (onglet GameZone).
export async function isGzManager() {
  try { const { data } = await sb.rpc("gz_is_manager"); return data === true; } catch (_e) { return false; }
}
// Destination après connexion, en tenant compte des responsables de tournoi (à utiliser partout à la place de landingFor).
// Retenu sur l'appareil (tl-landing) pour l'ouverture express de connexion.html.
export async function landingAfterLogin() {
  const roles = await myRoles();
  const staff = hasAny(roles, CONSOLE_ROLES) || await isGzManager();
  rememberLanding(staff);
  if (!staff) return "espace.html";
  if (lastSpace() !== "espace") return "/console";
  // « Dernier espace = Mon espace » est retenu sur l'APPAREIL, pas sur le compte : le choix d'une autre personne
  // ne doit pas envoyer sur un Mon espace vide quelqu'un qui n'est ni joueur ni parent (16.12.2026).
  if (await hasFamilySpace()) return "espace.html";
  rememberSpace("console");
  return "/console";
}
export function rememberLanding(staff) { try { localStorage.setItem("tl-landing", staff ? "staff" : "membre"); } catch (_e) { /* navigation privée */ } }
// Ce compte a-t-il vraiment quelque chose dans Mon espace (joueur ou parent) ? En cas de panne : oui, on ne déplace personne.
export async function hasFamilySpace() {
  try { const { data, error } = await sb.rpc("portal_has_space"); return error ? true : data === true; } catch (_e) { return true; }
}
// Dernier espace choisi via le bouton de bascule Console ⇄ Mon espace (mémorisé sur l'appareil).
export function lastSpace() { try { return localStorage.getItem("tl-space") || ""; } catch (_e) { return ""; } }
export function rememberSpace(s) { try { localStorage.setItem("tl-space", s); } catch (_e) { /* navigation privée */ } }

// ---- Dates en français : JJ-MM-AAAA (partout sur le site) ----
const pad2 = (n) => String(n).padStart(2, "0");
export function frDate(d) {
  if (!d) return "";
  const dt = d instanceof Date ? d : new Date(String(d).length <= 10 ? String(d) + "T00:00:00" : d);
  if (isNaN(dt)) {
    const s = String(d).slice(0, 10).split("-");
    return s.length === 3 ? `${s[2]}.${s[1]}.${s[0]}` : String(d);
  }
  return `${pad2(dt.getDate())}.${pad2(dt.getMonth() + 1)}.${dt.getFullYear()}`;
}
export function frDateTime(d) {
  if (!d) return "";
  const dt = d instanceof Date ? d : new Date(d);
  if (isNaN(dt)) return frDate(d);
  return `${pad2(dt.getDate())}.${pad2(dt.getMonth() + 1)}.${dt.getFullYear()} ${pad2(dt.getHours())}:${pad2(dt.getMinutes())}`;
}
// Pluriel correct : « 1 jour », « 5 jours »
export const jours = (d) => `${d} jour${d > 1 ? "s" : ""}`;

// ===================================================================
//  Messages d'authentification, en français
//  -------------------------------------------------------------------
//  Supabase répond en anglais. Deux travers à éviter, et on les avait tous
//  les deux : afficher sa phrase telle quelle sur une page française, ou —
//  pire — tout rabattre sur « Email ou mot de passe incorrect ». Une famille
//  dont le mot de passe est refusé parce qu'il figure dans une fuite connue
//  cherchait alors une faute de frappe qui n'existait pas.
//  Le texte par défaut reste au choix de l'appelant : « incorrect » convient
//  à un écran de connexion, pas à un changement de mot de passe.
// ===================================================================
export function messageAuth(error, defaut = "Une erreur est survenue. Réessaie dans un instant.") {
  if (!error) return "";
  const code = String(error.code || "");
  const txt = String(error.message || "");
  const dit = (re) => re.test(txt);

  // Refusé parce qu'il figure dans les listes de mots de passe volés
  // (protection « leaked password »), ou trop simple. Cas le plus déroutant :
  // rien n'est faux, il faut seulement en choisir un autre.
  if (code === "weak_password" || dit(/weak|pwned|leaked|easy to guess/i))
    return "Ce mot de passe est trop courant : il apparaît dans des listes de mots de passe déjà volés sur d'autres sites. Choisis-en un autre — par exemple trois mots sans rapport mis bout à bout.";
  if (code === "same_password" || dit(/should be different/i))
    return "C'est déjà ton mot de passe actuel. Choisis-en un nouveau.";
  if (code === "email_not_confirmed" || dit(/email not confirmed/i))
    return "Ton accès n'est pas encore activé. Ouvre le lien reçu par e-mail, ou demande-en un nouveau au secrétariat.";
  if (code === "invalid_credentials" || dit(/invalid login credentials/i))
    return "Email ou mot de passe incorrect.";
  if (code === "over_request_rate_limit" || code === "over_email_send_rate_limit" || dit(/rate limit|too many requests/i))
    return "Trop de tentatives d'affilée. Attends une minute, puis réessaie.";
  if (code === "user_not_found" || dit(/user not found/i))
    return "Aucun compte à cette adresse. Écris au secrétariat : info@teamlausanne.ch";
  if (code === "signup_disabled" || dit(/signups? not allowed|signup is disabled/i))
    return "Les comptes sont créés par le club. Écris au secrétariat : info@teamlausanne.ch";
  // Panne réseau : surtout ne pas dire « mot de passe incorrect ».
  if (dit(/failed to fetch|network|load failed|fetch failed/i))
    return navigator.onLine
      ? "Le serveur n'a pas répondu. Réessaie dans un instant."
      : "Pas de connexion. Vérifie ton accès à Internet, puis réessaie.";
  return defaut;
}

// Redirige vers l'accueil si pas de session. Renvoie la session sinon.
export async function requireLogin() {
  const session = await getSession();
  if (!session) { location.href = "/"; return null; }
  return session;
}

// ===================================================================
//  App native (coquille Capacitor, dossier mobile/) : notifications du téléphone
//  Le site tourne dans le navigateur interne de l'app, où les notifications « navigateur » (web push) n'existent pas.
//  On passe donc par le pont natif que Capacitor injecte dans la page (window.Capacitor) : le téléphone obtient un
//  jeton Firebase, qu'on enregistre dans push_devices ; le serveur (fonction push-native) envoie vers ces jetons.
//  Hors de l'app (Chrome, Safari, ordinateur), tout ceci ne fait rien.
// ===================================================================
export const isNativeApp = () => { try { return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()); } catch (_e) { return false; } };
const NATIVE_TOKEN_KEY = "tl-native-push-token";
let nativePushStarted = false;

export async function initNativePush() {
  if (!isNativeApp() || nativePushStarted) return;
  const cap = window.Capacitor, P = "PushNotifications";
  if (!cap.nativePromise || !cap.nativeCallback) return;
  nativePushStarted = true;
  try {
    // Le téléphone a obtenu (ou renouvelé) son jeton : on le rattache au compte connecté.
    cap.nativeCallback(P, "addListener", { eventName: "registration" }, async (t) => {
      const token = t && t.value; if (!token) return;
      try { localStorage.setItem(NATIVE_TOKEN_KEY, token); } catch (_e) { /* stockage indisponible */ }
      const platform = cap.getPlatform && cap.getPlatform() === "ios" ? "ios" : "android";
      const { error } = await sb.rpc("push_register_device", { p_token: token, p_platform: platform });
      if (error) console.warn("push_register_device :", error.message);
    });
    cap.nativeCallback(P, "addListener", { eventName: "registrationError" }, (e) => console.warn("Notifications natives :", e && e.error));
    // Tap sur une notification : on ouvre la page indiquée (chemin du même site uniquement).
    cap.nativeCallback(P, "addListener", { eventName: "pushNotificationActionPerformed" }, (a) => {
      const url = a && a.notification && a.notification.data && a.notification.data.url;
      if (typeof url === "string" && url.startsWith("/") && !url.startsWith("//") && location.pathname + location.search !== url) location.href = url;
    });
    // Canal Android « important » : sans lui, la notification arrive sans bandeau ni son.
    try { await cap.nativePromise(P, "createChannel", { id: "general", name: "Notifications", description: "Mails, cours, news", importance: 5, visibility: 1 }); } catch (_e) { /* iOS : pas de canaux */ }
    let perm = await cap.nativePromise(P, "checkPermissions", {});
    if (perm && perm.receive !== "granted") perm = await cap.nativePromise(P, "requestPermissions", {});
    if (perm && perm.receive === "granted") await cap.nativePromise(P, "register", {});
  } catch (e) { console.warn("Notifications natives indisponibles :", e && e.message ? e.message : e); }
}

// À appeler AVANT sb.auth.signOut() : ce téléphone ne doit plus recevoir les notifications du compte qui se déconnecte.
export async function releaseNativePush() {
  if (!isNativeApp()) return;
  let token = ""; try { token = localStorage.getItem(NATIVE_TOKEN_KEY) || ""; } catch (_e) { /* rien */ }
  if (token) { try { await sb.rpc("push_unregister_device", { p_token: token }); } catch (_e) { /* hors ligne */ } }
  nativePushStarted = false;
}

// ===================================================================
//  « Supprimer mon compte » — fenêtre commune à la console (Mon profil) et à Mon espace (Profil).
//  Exigé par Apple et Google : la suppression doit pouvoir se lancer DEPUIS l'app. Fonction serveur : account-delete.
//  Fenêtre autonome (styles en ligne) : common.js ne dépend ni des modales de la console ni de celles du portail.
// ===================================================================
export function openDeleteAccount() {
  const ov = document.createElement("div");
  ov.setAttribute("style", "position:fixed;inset:0;z-index:10000;background:rgba(10,18,40,.55);display:flex;align-items:center;justify-content:center;padding:16px");
  ov.innerHTML = `<div style="background:#fff;color:#111;border-radius:18px;max-width:440px;width:100%;box-sizing:border-box;padding:22px;font-size:.95rem;line-height:1.45;max-height:92vh;overflow:auto">
    <h2 style="margin:0 0 10px;font-size:1.2rem;color:#b3261e">Supprimer mon compte</h2>
    <p style="margin:0 0 10px">Ton accès est supprimé <b>tout de suite</b> : plus de connexion possible avec cette adresse, et plus aucune notification sur tes appareils. C'est <b>définitif</b>.</p>
    <p style="margin:0 0 12px;color:#4b5563;font-size:.88rem">Le dossier du membre à l'académie (inscriptions, présences, factures) n'est pas effacé par ce bouton : il sert à la gestion des cours, et les pièces comptables doivent être conservées 10 ans. Tu peux demander son effacement ci-dessous : le secrétariat le traite sous 30 jours.</p>
    <label style="display:flex;flex-direction:row;gap:8px;align-items:flex-start;margin:0 0 14px;font-weight:400"><input type="checkbox" id="da-erase" style="width:auto;margin-top:3px" /><span>Je demande aussi l'effacement des données de mon dossier (tout ce que la loi n'oblige pas à conserver).</span></label>
    <label style="display:block;margin:0 0 6px;font-weight:600">Pour confirmer, écris SUPPRIMER</label>
    <input type="text" id="da-word" autocomplete="off" autocapitalize="characters" style="width:100%;box-sizing:border-box" />
    <p id="da-err" style="color:#b3261e;margin:8px 0 0;font-size:.88rem" hidden></p>
    <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:16px;flex-wrap:wrap">
      <button type="button" id="da-cancel" class="ghost">Annuler</button>
      <button type="button" id="da-go" style="background:#b3261e;color:#fff" disabled>Supprimer définitivement</button>
    </div></div>`;
  document.body.appendChild(ov);
  const q = (id) => ov.querySelector("#" + id);
  const close = () => ov.remove();
  q("da-cancel").addEventListener("click", close);
  ov.addEventListener("click", (e) => { if (e.target === ov) close(); });
  q("da-word").addEventListener("input", () => { q("da-go").disabled = q("da-word").value.trim().toUpperCase() !== "SUPPRIMER"; });
  q("da-go").addEventListener("click", async () => {
    const btn = q("da-go"), err = q("da-err"); err.hidden = true;
    btn.disabled = true; btn.textContent = "Suppression…";
    await releaseNativePush();
    const { data, error } = await sb.functions.invoke("account-delete", { body: { confirm: "SUPPRIMER", erase_data: q("da-erase").checked } });
    let msg = error ? error.message : (data && data.error) || "";
    if (error) { try { msg = (await error.context.json())?.error || msg; } catch (_e) { /* pas de détail */ } }
    if (msg) { err.textContent = msg; err.hidden = false; btn.disabled = false; btn.textContent = "Supprimer définitivement"; return; }
    try { await sb.auth.signOut(); } catch (_e) { /* le compte n'existe plus : rien à fermer côté serveur */ }
    try { localStorage.removeItem("tl-space"); } catch (_e) { /* rien */ }
    ov.querySelector("div").innerHTML = `<h2 style="margin:0 0 10px;font-size:1.2rem">Compte supprimé</h2><p style="margin:0">Ton accès a été supprimé. Merci d'avoir utilisé Team Lausanne.</p>`;
    setTimeout(() => { location.href = "/"; }, 2500);
  });
}
