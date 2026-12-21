// Generated from src/main.ts. Run npm run compile after editing.
"use strict";
(() => {
  // src/project-links.ts
  var projectLabels = {
    "en": [
      "Privacy",
      "About us"
    ],
    "de": [
      "Datenschutz",
      "\xDCber uns"
    ],
    "pl": [
      "Prywatno\u015B\u0107",
      "O nas"
    ],
    "fr": [
      "Confidentialit\xE9",
      "\xC0 propos"
    ],
    "es": [
      "Privacidad",
      "Sobre nosotros"
    ],
    "pt": [
      "Privacidade",
      "Sobre n\xF3s"
    ],
    "it": [
      "Privacy",
      "Chi siamo"
    ],
    "la": [
      "De notitiis privatis",
      "De nobis"
    ]
  };
  function projectLinks() {
    const language = document.documentElement.lang.toLowerCase().split("-")[0] || "en";
    const page = ["en", "pl", "de", "fr", "pt", "es"].includes(language) ? language : "en";
    const labels = projectLabels[language] ?? projectLabels.en;
    const base = "https://drlechk.github.io/smartrosary/";
    for (const group of document.querySelectorAll(".sr-project-links")) {
      const links = group.querySelectorAll("a");
      for (const [i, prefix] of ["", "privacy-", "about-"].entries()) {
        const link = links[i];
        if (!link) continue;
        link.textContent = ["Smart Rosary", ...labels][i];
        link.href = base + prefix + page + ".html";
        link.hreflang = page;
      }
    }
  }
  addEventListener("DOMContentLoaded", () => {
    projectLinks();
    new MutationObserver(projectLinks).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  });

  // src/theme.ts
  var modes = {
    en: ["Light mode", "Dark mode"],
    pl: ["Tryb jasny", "Tryb ciemny"],
    de: ["Heller Modus", "Dunkler Modus"],
    fr: ["Mode clair", "Mode sombre"],
    es: ["Modo claro", "Modo oscuro"],
    pt: ["Modo claro", "Modo escuro"],
    it: ["Modalit\xE0 chiara", "Modalit\xE0 scura"],
    la: ["Modus clarus", "Modus obscurus"]
  };
  function locale() {
    const language = document.documentElement.lang.split("-")[0] ?? "";
    return Object.hasOwn(modes, language) ? language : "en";
  }
  function translated(render) {
    render(locale());
    new MutationObserver(() => render(locale())).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"]
    });
  }
  function enableTheme() {
    const root = document.documentElement;
    const previous = document.querySelector("#themeToggle");
    const button = document.querySelector("#sr-mode");
    if (!button) return;
    const preference = matchMedia("(prefers-color-scheme: dark)");
    const key = "dashboard-theme";
    let saved = null;
    try {
      saved = localStorage.getItem(key);
    } catch {
    }
    if (saved !== "light" && saved !== "dark") saved = null;
    let dark = false;
    function refreshLabel(lang) {
      if (!button) return;
      button.title = modes[lang][dark ? 0 : 1];
      button.setAttribute("aria-label", button.title);
      button.textContent = dark ? "\u2600" : "\u263E";
    }
    function apply() {
      dark = saved ? saved === "dark" : preference.matches;
      const mode = dark ? "dark" : "light";
      root.dataset.srTheme = mode;
      root.dataset.theme = mode;
      root.classList.toggle("theme-light", !dark);
      document.body.classList.toggle("theme-light", !dark);
      document.body.classList.toggle("dark", dark);
      refreshLabel(locale());
      document.dispatchEvent(new CustomEvent("sr-theme", { detail: mode }));
    }
    apply();
    previous?.setAttribute("hidden", "");
    button.hidden = false;
    translated(refreshLabel);
    button.addEventListener("click", () => {
      saved = dark ? "light" : "dark";
      try {
        localStorage.setItem(key, saved);
      } catch {
      }
      apply();
    });
    preference.addEventListener("change", () => {
      if (!saved) apply();
    });
  }

  // src/browser-hint.ts
  var hints = {
    "en": "Device connection needs Web Bluetooth. Try Chrome on a compatible device.",
    "de": "Die Ger\xE4teverbindung ben\xF6tigt Web Bluetooth. Verwende daf\xFCr zum Beispiel Chrome auf einem kompatiblen Ger\xE4t.",
    "fr": "La connexion \xE0 l\u2019appareil n\xE9cessite Web Bluetooth. Utilisez par exemple Chrome sur un appareil compatible.",
    "es": "La conexi\xF3n con el dispositivo requiere Web Bluetooth. Prueba Chrome en un dispositivo compatible.",
    "pt": "A liga\xE7\xE3o ao dispositivo requer Web Bluetooth. Experimente o Chrome num dispositivo compat\xEDvel.",
    "pl": "Po\u0142\u0105czenie z urz\u0105dzeniem wymaga Web Bluetooth. U\u017Cyj na przyk\u0142ad Chrome na zgodnym urz\u0105dzeniu.",
    "it": "Per collegare il dispositivo serve Web Bluetooth. Prova Chrome su un dispositivo compatibile."
  };
  window.addEventListener("DOMContentLoaded", () => {
    if ("bluetooth" in navigator && window.isSecureContext) return;
    const hint = document.createElement("p");
    hint.className = "sr-browser-hint";
    document.querySelector(".sr-messages")?.append(hint);
    translated((lang) => {
      hint.textContent = hints[lang] ?? hints.en;
    });
  });

  // src/language-links.ts
  function localizeLinks() {
    const root = document.documentElement;
    const lang = root.lang.split("-")[0];
    if (!lang || !/^(de|en|pl|es|fr|pt|it|la)$/.test(lang)) return;
    for (const anchor of document.querySelectorAll("a[href]:not([download])")) {
      if (anchor.getAttribute("href")?.startsWith("#")) continue;
      const url = new URL(anchor.href, location.href);
      const published = url.hostname === "drlechk.github.io" && /^\/smartrosary(?:-(?:dashboard|web-installer|howto|history-editor|intentions(?:-editor)?|audio))?\//.test(url.pathname);
      const local = root.dataset.site === "landing-page" && url.origin === location.origin;
      if (!(published || local) || !/(?:\/|\.html)$/.test(url.pathname)) continue;
      url.searchParams.set(url.pathname.includes("/smartrosary-audio/") ? "ui" : "lang", lang);
      if (anchor.href !== url.href) anchor.href = url.href;
    }
    const current = new URL(location.href);
    const parameter = root.dataset.site === "audio" ? "ui" : "lang";
    if (current.searchParams.has(parameter) && current.searchParams.get(parameter) !== lang) {
      current.searchParams.set(parameter, lang);
      try {
        history.replaceState(history.state, "", current);
      } catch {
      }
    }
  }
  window.addEventListener("DOMContentLoaded", () => setTimeout(() => {
    new MutationObserver(localizeLinks).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    localizeLinks();
  }, 0));
  window.addEventListener("pageshow", localizeLinks);

  // src/mobile-menu.ts
  function mobileMenu(nav, tools) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "sr-burger";
    button.innerHTML = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 5h18M3 12h18M3 19h18"/></svg>';
    nav.id = "sr-navigation";
    nav.classList.add("sr-menu");
    button.setAttribute("aria-controls", nav.id);
    tools.append(button);
    function toggle(open) {
      button.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("sr-open", open);
    }
    toggle(false);
    translated((lang) => {
      button.setAttribute("aria-label", lang === "de" ? "Men\xFC" : lang === "es" ? "Men\xFA" : "Menu");
    });
    button.addEventListener("click", () => toggle(!nav.classList.contains("sr-open")));
    document.addEventListener("click", (e) => {
      if (!(e.target instanceof Element) || button.contains(e.target)) return;
      if (nav.contains(e.target) && e.target.closest("a")) button.focus({ preventScroll: true });
      toggle(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("sr-open")) {
        toggle(false);
        button.focus();
      }
    });
    document.addEventListener("focusin", (e) => {
      if (e.target instanceof Element && !nav.contains(e.target) && !button.contains(e.target)) toggle(false);
    });
  }
  function headerMenu(ids) {
    const tools = document.querySelector(".header-controls");
    if (!tools) return;
    const nav = document.createElement("nav");
    nav.className = "sr-jump";
    for (const id of ids) {
      const target = document.getElementById(id);
      if (!target) continue;
      const link = document.createElement("a");
      link.href = "#" + id;
      translated(() => {
        link.textContent = target.textContent;
      });
      nav.append(link);
    }
    mobileMenu(nav, tools);
    tools.after(nav);
  }
  function labelActions() {
    document.querySelectorAll(".toolbar-top button").forEach((button) => {
      const label = () => {
        button.title = button.textContent?.trim() ?? "";
      };
      new MutationObserver(label).observe(button, { childList: true, subtree: true, characterData: true });
      label();
    });
  }

  // src/main.ts
  addEventListener("DOMContentLoaded", () => {
    languagePicker();
    enableTheme();
    labelActions();
    headerMenu(["filesTitle", "activityTitle", "entriesTitle"]);
  });
  var languages = ["de", "pl", "fr", "es", "pt"];
  var messages = {
    "Add prayer": ["Gebet nachtragen", "Dodaj modlitw\u0119", "Ajouter une pri\xE8re", "A\xF1adir oraci\xF3n", "Adicionar ora\xE7\xE3o"],
    "All five parts (I\u2013V)": ["Alle f\xFCnf Teile (I\u2013V)", "Wszystkie pi\u0119\u0107 cz\u0119\u015Bci (I\u2013V)", "Les cinq dizaines (I\u2013V)", "Las cinco decenas (I\u2013V)", "As cinco dezenas (I\u2013V)"],
    "History Editor": ["Verlaufseditor", "Edytor historii", "\xC9diteur d\u2019historique", "Editor del historial", "Editor de hist\xF3rico"],
    "Connect": ["Verbinden", "Po\u0142\u0105cz", "Connecter", "Conectar", "Ligar"],
    "Refresh": ["Aktualisieren", "Od\u015Bwie\u017C", "Actualiser", "Actualizar", "Atualizar"],
    "Disconnect": ["Trennen", "Roz\u0142\u0105cz", "D\xE9connecter", "Desconectar", "Desligar"],
    "Not connected": ["Nicht verbunden", "Brak po\u0142\u0105czenia", "Non connect\xE9", "Sin conexi\xF3n", "Sem liga\xE7\xE3o"],
    "Confirm on device": ["Am Ger\xE4t best\xE4tigen", "Potwierd\u017A na urz\u0105dzeniu", "Confirmez sur l\u2019appareil", "Confirma en el dispositivo", "Confirme no dispositivo"],
    "History files": ["Verlaufsdateien", "Pliki historii", "Fichiers d\u2019historique", "Archivos del historial", "Ficheiros do hist\xF3rico"],
    "Sync clock": ["Uhr stellen", "Ustaw zegar", "R\xE9gler l\u2019heure", "Ajustar reloj", "Ajustar rel\xF3gio"],
    "File info": ["Dateiinfo", "Dane pliku", "D\xE9tails du fichier", "Detalles del archivo", "Detalhes do ficheiro"],
    "Download Raw": ["Original sichern", "Pobierz orygina\u0142", "Sauvegarder l\u2019original", "Guardar original", "Guardar original"],
    "Delete Log": ["Verlauf l\xF6schen", "Usu\u0144 histori\u0119", "Effacer l\u2019historique", "Borrar historial", "Apagar hist\xF3rico"],
    "Create New Log": ["Neuer Verlauf", "Nowa historia", "Nouvel historique", "Nuevo historial", "Novo hist\xF3rico"],
    "Open local file": ["Datei \xF6ffnen", "Otw\xF3rz plik", "Ouvrir un fichier", "Abrir archivo", "Abrir ficheiro"],
    "Upload & Restore": ["Auf Ger\xE4t wiederherstellen", "Przywr\xF3\u0107 na urz\u0105dzeniu", "Restaurer sur l\u2019appareil", "Restaurar en el dispositivo", "Restaurar no dispositivo"],
    "Activity": ["Aktivit\xE4t", "Aktywno\u015B\u0107", "Activit\xE9", "Actividad", "Atividade"],
    "Bucket:": ["Zeitraum", "Okres", "P\xE9riode", "Per\xEDodo", "Per\xEDodo"],
    "Day": ["Tag", "Dzie\u0144", "Jour", "D\xEDa", "Dia"],
    "Week": ["Woche", "Tydzie\u0144", "Semaine", "Semana", "Semana"],
    "Month": ["Monat", "Miesi\u0105c", "Mois", "Mes", "M\xEAs"],
    "Year": ["Jahr", "Rok", "Ann\xE9e", "A\xF1o", "Ano"],
    "\u25C0 Prev": ["\u25C0 Zur\xFCck", "\u25C0 Wstecz", "\u25C0 Avant", "\u25C0 Anterior", "\u25C0 Anterior"],
    "Next \u25B6": ["Weiter \u25B6", "Dalej \u25B6", "Apr\xE8s \u25B6", "Siguiente \u25B6", "Seguinte \u25B6"],
    "Entries": ["Eintr\xE4ge", "Wpisy", "Entr\xE9es", "Registros", "Registos"],
    "Download Edited": ["\xC4nderungen herunterladen", "Pobierz zmiany", "T\xE9l\xE9charger la copie", "Descargar copia", "Transferir c\xF3pia"],
    "Upload Edited": ["Auf Ger\xE4t \xFCbertragen", "Wy\u015Blij na urz\u0105dzenie", "Envoyer \xE0 l\u2019appareil", "Enviar al dispositivo", "Enviar para o dispositivo"],
    "edited": ["bearbeitet", "zmieniono", "modifi\xE9", "modificado", "alterado"],
    "Entries use local time. Charts use device time (CET/CEST).": ["Eintr\xE4ge in Ortszeit. Diagramme in Ger\xE4tezeit (MEZ/MESZ).", "Wpisy wed\u0142ug czasu lokalnego. Wykresy wed\u0142ug czasu urz\u0105dzenia (CET/CEST).", "Entr\xE9es en heure locale. Graphiques \xE0 l\u2019heure de l\u2019appareil (CET/CEST).", "Registros en hora local. Gr\xE1ficos en hora del dispositivo (CET/CEST).", "Registos na hora local. Gr\xE1ficos na hora do dispositivo (CET/CEST)."],
    "Edit entry": ["Eintrag bearbeiten", "Edytuj wpis", "Modifier l\u2019entr\xE9e", "Editar registro", "Editar registo"],
    "Date": ["Datum", "Data", "Date", "Fecha", "Data"],
    "Time": ["Uhrzeit", "Godzina", "Heure", "Hora", "Hora"],
    "Date/Time": ["Datum/Zeit", "Data i czas", "Date/heure", "Fecha/hora", "Data/hora"],
    "Prayer": ["Gebet", "Modlitwa", "Pri\xE8re", "Oraci\xF3n", "Ora\xE7\xE3o"],
    "Part": ["Teil", "Cz\u0119\u015B\u0107", "Partie", "Parte", "Parte"],
    "Intent": ["Anliegen", "Intencja", "Intention", "Intenci\xF3n", "Inten\xE7\xE3o"],
    "Intention": ["Anliegen", "Intencja", "Intention", "Intenci\xF3n", "Inten\xE7\xE3o"],
    "Actions": ["Aktionen", "Opcje", "Actions", "Acciones", "A\xE7\xF5es"],
    "Cancel": ["Abbrechen", "Anuluj", "Annuler", "Cancelar", "Cancelar"],
    "Save": ["Speichern", "Zapisz", "Enregistrer", "Guardar", "Guardar"],
    "Edit": ["Bearbeiten", "Edytuj", "Modifier", "Editar", "Editar"],
    "Delete": ["L\xF6schen", "Usu\u0144", "Supprimer", "Borrar", "Apagar"],
    "None": ["Keine", "Brak", "Aucun", "Ninguno", "Nenhum"],
    "Joyful": ["Freudenreiche", "Radosne", "Joyeux", "Gozosos", "Gozosos"],
    "Sorrowful": ["Schmerzhafte", "Bolesne", "Douloureux", "Dolorosos", "Dolorosos"],
    "Glorious": ["Glorreiche", "Chwalebne", "Glorieux", "Gloriosos", "Gloriosos"],
    "Luminous": ["Lichtreiche", "\u015Awiat\u0142a", "Lumineux", "Luminosos", "Luminosos"],
    "Divine Mercy": ["G\xF6ttliche Barmherzigkeit", "Mi\u0142osierdzie Bo\u017Ce", "Mis\xE9ricorde divine", "Divina Misericordia", "Divina Miseric\xF3rdia"],
    "Chaplet of Peace": ["Friedenskrone", "Koronka pokoju", "Chapelet de la paix", "Coronilla de la paz", "Ter\xE7o da paz"],
    "Other": ["Sonstige", "Inne", "Autres", "Otros", "Outros"],
    "Complete": ["Vollst\xE4ndig", "Ca\u0142o\u015B\u0107", "Complet", "Completo", "Completo"],
    "Date unavailable": ["Ohne Datum", "Brak daty", "Sans date", "Sin fecha", "Sem data"],
    "device time was not set": ["Uhr nicht gestellt", "Nie ustawiono zegara", "Heure non r\xE9gl\xE9e", "Reloj sin ajustar", "Rel\xF3gio por ajustar"],
    "invalid timestamp": ["Ung\xFCltige Zeit", "B\u0142\u0119dny czas", "Heure invalide", "Hora no v\xE1lida", "Hora inv\xE1lida"],
    "Delete this entry?": ["Eintrag l\xF6schen?", "Usun\u0105\u0107 wpis?", "Supprimer cette entr\xE9e ?", "\xBFBorrar este registro?", "Apagar este registo?"],
    "Delete history.bin (truncate)?": ["Den gesamten Verlauf auf dem Ger\xE4t l\xF6schen?", "Usun\u0105\u0107 ca\u0142\u0105 histori\u0119 na urz\u0105dzeniu?", "Supprimer tout l\u2019historique de l\u2019appareil ?", "\xBFBorrar todo el historial del dispositivo?", "Apagar todo o hist\xF3rico do dispositivo?"],
    "Create new empty history.bin?": ["Ger\xE4teverlauf durch eine leere Datei ersetzen?", "Zast\u0105pi\u0107 histori\u0119 pustym plikiem?", "Remplacer l\u2019historique par un fichier vide ?", "\xBFReemplazar el historial por un archivo vac\xEDo?", "Substituir o hist\xF3rico por um ficheiro vazio?"],
    "Discard local changes?": ["Lokale \xC4nderungen verwerfen?", "Odrzuci\u0107 zmiany lokalne?", "Abandonner les modifications locales ?", "\xBFDescartar cambios locales?", "Descartar altera\xE7\xF5es locais?"],
    "Overwrite device history? Keep a backup first.": ["Verlauf auf dem Ger\xE4t \xFCberschreiben? Sichere zuvor das Original.", "Nadpisa\u0107 histori\u0119 na urz\u0105dzeniu? Najpierw wykonaj kopi\u0119.", "\xC9craser l\u2019historique de l\u2019appareil ? Gardez d\u2019abord une copie.", "\xBFSobrescribir el historial del dispositivo? Guarda antes una copia.", "Substituir o hist\xF3rico do dispositivo? Guarde primeiro uma c\xF3pia."],
    "Choose a complete history.bin file.": ["Bitte eine vollst\xE4ndige history.bin ausw\xE4hlen.", "Wybierz pe\u0142ny plik history.bin.", "S\xE9lectionnez un fichier history.bin complet.", "Selecciona un archivo history.bin completo.", "Selecione um ficheiro history.bin completo."],
    "Device disconnected.": ["Ger\xE4t getrennt.", "Roz\u0142\u0105czono urz\u0105dzenie.", "Appareil d\xE9connect\xE9.", "Dispositivo desconectado.", "Dispositivo desligado."],
    "Access denied on device.": ["Zugriff am Ger\xE4t abgelehnt.", "Urz\u0105dzenie odm\xF3wi\u0142o dost\u0119pu.", "Acc\xE8s refus\xE9 sur l\u2019appareil.", "Acceso denegado en el dispositivo.", "Acesso recusado no dispositivo."],
    "Device confirmation timed out.": ["Zeit f\xFCr Ger\xE4tefreigabe abgelaufen.", "Up\u0142yn\u0105\u0142 czas na potwierdzenie.", "D\xE9lai de confirmation d\xE9pass\xE9.", "Se agot\xF3 el tiempo de confirmaci\xF3n.", "Tempo de confirma\xE7\xE3o esgotado."],
    "Web Bluetooth unavailable. Open a local history.bin or use a compatible browser.": ["Web Bluetooth fehlt. \xD6ffne eine lokale history.bin oder nutze einen kompatiblen Browser.", "Brak Web Bluetooth. Otw\xF3rz lokalny plik history.bin lub u\u017Cyj zgodnej przegl\u0105darki.", "Web Bluetooth indisponible. Ouvrez un fichier history.bin local ou utilisez un navigateur compatible.", "Web Bluetooth no disponible. Abre un archivo history.bin local o usa un navegador compatible.", "Web Bluetooth indispon\xEDvel. Abra um ficheiro history.bin local ou utilize um navegador compat\xEDvel."],
    "No data yet. Open a local file or refresh the device first.": ["\xD6ffne zuerst eine Datei oder aktualisiere den Ger\xE4teverlauf.", "Otw\xF3rz plik lub od\u015Bwie\u017C histori\u0119 urz\u0105dzenia.", "Ouvrez un fichier ou actualisez l\u2019appareil.", "Abre un archivo o actualiza el dispositivo.", "Abra um ficheiro ou atualize o dispositivo."],
    "History transfer timed out.": ["Zeit\xFCberschreitung bei der \xDCbertragung.", "Przekroczono czas przesy\u0142ania.", "D\xE9lai de transfert d\xE9pass\xE9.", "Se agot\xF3 el tiempo de transferencia.", "Tempo de transfer\xEAncia esgotado."],
    "Expected complete five-byte history records.": ["Es sind vollst\xE4ndige 5-Byte-Eintr\xE4ge erforderlich.", "Wymagane s\u0105 pe\u0142ne wpisy po 5 bajt\xF3w.", "Entr\xE9es compl\xE8tes de 5 octets requises.", "Se requieren registros completos de 5 bytes.", "S\xE3o necess\xE1rios registos completos de 5 bytes."],
    "Device reported an incorrect history size.": ["Das Ger\xE4t meldet eine falsche Dateigr\xF6\xDFe.", "Urz\u0105dzenie zg\u0142osi\u0142o nieprawid\u0142owy rozmiar.", "Taille de fichier incorrecte sur l\u2019appareil.", "El dispositivo indica un tama\xF1o incorrecto.", "O dispositivo indicou um tamanho incorreto."],
    "Device is not ready.": ["Ger\xE4t nicht bereit.", "Urz\u0105dzenie nie jest gotowe.", "Appareil indisponible.", "Dispositivo no disponible.", "Dispositivo indispon\xEDvel."],
    "Device confirmed": ["Vom Ger\xE4t best\xE4tigt", "Potwierdzono", "Confirm\xE9 par l\u2019appareil", "Confirmado por el dispositivo", "Confirmado pelo dispositivo"],
    "Received and verified": ["Empfangen und gepr\xFCft", "Odebrano i sprawdzono", "Re\xE7u et v\xE9rifi\xE9", "Recibido y verificado", "Recebido e verificado"],
    "Downloading": ["Empfang", "Pobieranie", "R\xE9ception", "Descargando", "A transferir"],
    "Uploading": ["\xDCbertragung", "Wysy\u0142anie", "Envoi", "Enviando", "A enviar"],
    "Decades": ["Ges\xE4tzchen", "Dziesi\u0105tki", "Dizaines", "Decenas", "Dezenas"],
    "Chaplets": ["Kronen", "Koronki", "Chapelets", "Coronillas", "Ter\xE7os"],
    "Undated": ["Ohne Datum", "Bez daty", "Sans date", "Sin fecha", "Sem data"],
    "Choose a valid date between 2020 and 2099.": ["Bitte ein g\xFCltiges Datum zwischen 2020 und 2099 w\xE4hlen.", "Wybierz prawid\u0142ow\u0105 dat\u0119 od 2020 do 2099.", "Choisissez une date entre 2020 et 2099.", "Elige una fecha entre 2020 y 2099.", "Selecione uma data entre 2020 e 2099."],
    "Language": ["Sprache", "J\u0119zyk", "Langue", "Idioma", "Idioma"],
    "Transfer failed": ["\xDCbertragung fehlgeschlagen", "B\u0142\u0105d przesy\u0142ania", "\xC9chec du transfert", "Error de transferencia", "Erro de transfer\xEAncia"],
    "History download rejected": ["Download abgelehnt", "Odrzucono pobieranie", "T\xE9l\xE9chargement refus\xE9", "Descarga rechazada", "Transfer\xEAncia recusada"],
    "Another transfer is in progress.": ["Eine \xDCbertragung l\xE4uft bereits.", "Trwa przesy\u0142anie.", "Un transfert est en cours.", "Hay una transferencia en curso.", "Transfer\xEAncia em curso."],
    "BLE packet size too small.": ["BLE-Paket zu klein.", "Za ma\u0142y pakiet BLE.", "Paquet BLE trop petit.", "Paquete BLE demasiado peque\xF1o.", "Pacote BLE demasiado pequeno."],
    "Connect to upload edited entries": ["Zum \xDCbertragen verbinden", "Po\u0142\u0105cz, aby wys\u0142a\u0107 wpisy", "Connectez-vous pour envoyer", "Conecta para enviar", "Ligue para enviar"]
  };
  function languagePicker() {
    const selector = document.querySelector("#language");
    if (!selector) return;
    const root = document.documentElement;
    let preferred = navigator.language.slice(0, 2);
    try {
      preferred = localStorage.getItem("sr_lang") || preferred;
    } catch {
    }
    const requested = new URLSearchParams(location.search).get("lang");
    if (requested && (requested === "en" || languages.includes(requested))) preferred = requested;
    selector.value = languages.includes(preferred) ? preferred : "en";
    const labels = /* @__PURE__ */ new Map();
    for (const element of document.querySelectorAll("header button,main button,main h2,main label,main option,#entriesDirty,#entryHint,dialog h3,dialog button,dialog label,dialog label span")) {
      for (const child of element.childNodes) {
        if (child instanceof Text && child.data.trim()) labels.set(child, child.data.trim());
      }
    }
    function apply(lang) {
      const index = languages.indexOf(lang);
      const translate = (key) => messages[key]?.[index] ?? key;
      root.lang = lang;
      for (const [node, original] of labels) node.data = translate(original);
      document.title = "Smart Rosary \xB7 " + translate("History Editor");
      for (const id of ["titleTxt", "historyHeading"]) document.getElementById(id).textContent = translate("History Editor");
      selector?.setAttribute("aria-label", translate("Language"));
      document.dispatchEvent(new CustomEvent("history-language", { detail: translate }));
    }
    apply(selector.value);
    selector.addEventListener("change", () => {
      try {
        localStorage.setItem("sr_lang", selector.value);
      } catch {
      }
      apply(selector.value);
    });
  }
})();
