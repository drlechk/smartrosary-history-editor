import './project-links';
import './browser-hint';
import './language-links';
import { enableTheme } from './theme';
import { headerMenu, labelActions } from './mobile-menu';

addEventListener('DOMContentLoaded', () => {
  languagePicker();
  enableTheme();
  labelActions();
  headerMenu(['filesTitle','activityTitle','entriesTitle']);
});

const languages = ['de','pl','fr','es','pt'];
const messages: Record<string, [string,string,string,string,string]> = {
"Add prayer": ["Gebet nachtragen", "Dodaj modlitwę", "Ajouter une prière", "Añadir oración", "Adicionar oração"], "All five parts (I–V)": ["Alle fünf Teile (I–V)", "Wszystkie pięć części (I–V)", "Les cinq dizaines (I–V)", "Las cinco decenas (I–V)", "As cinco dezenas (I–V)"],
  "History Editor": ["Verlaufseditor", "Edytor historii", "Éditeur d’historique", "Editor del historial", "Editor de histórico"],
  "Connect": ["Verbinden", "Połącz", "Connecter", "Conectar", "Ligar"],
  "Refresh": ["Aktualisieren", "Odśwież", "Actualiser", "Actualizar", "Atualizar"],
  "Disconnect": ["Trennen", "Rozłącz", "Déconnecter", "Desconectar", "Desligar"],
  "Not connected": ["Nicht verbunden", "Brak połączenia", "Non connecté", "Sin conexión", "Sem ligação"],
  "Confirm on device": ["Am Gerät bestätigen", "Potwierdź na urządzeniu", "Confirmez sur l’appareil", "Confirma en el dispositivo", "Confirme no dispositivo"],
  "History files": ["Verlaufsdateien", "Pliki historii", "Fichiers d’historique", "Archivos del historial", "Ficheiros do histórico"],
  "Sync clock": ["Uhr stellen", "Ustaw zegar", "Régler l’heure", "Ajustar reloj", "Ajustar relógio"],
  "File info": ["Dateiinfo", "Dane pliku", "Détails du fichier", "Detalles del archivo", "Detalhes do ficheiro"],
  "Download Raw": ["Original sichern", "Pobierz oryginał", "Sauvegarder l’original", "Guardar original", "Guardar original"],
  "Delete Log": ["Verlauf löschen", "Usuń historię", "Effacer l’historique", "Borrar historial", "Apagar histórico"],
  "Create New Log": ["Neuer Verlauf", "Nowa historia", "Nouvel historique", "Nuevo historial", "Novo histórico"],
  "Open local file": ["Datei öffnen", "Otwórz plik", "Ouvrir un fichier", "Abrir archivo", "Abrir ficheiro"],
  "Upload & Restore": ["Auf Gerät wiederherstellen", "Przywróć na urządzeniu", "Restaurer sur l’appareil", "Restaurar en el dispositivo", "Restaurar no dispositivo"],
  "Activity": ["Aktivität", "Aktywność", "Activité", "Actividad", "Atividade"],
  "Bucket:": ["Zeitraum", "Okres", "Période", "Período", "Período"],
  "Day": ["Tag", "Dzień", "Jour", "Día", "Dia"],
  "Week": ["Woche", "Tydzień", "Semaine", "Semana", "Semana"],
  "Month": ["Monat", "Miesiąc", "Mois", "Mes", "Mês"],
  "Year": ["Jahr", "Rok", "Année", "Año", "Ano"],
  "◀ Prev": ["◀ Zurück", "◀ Wstecz", "◀ Avant", "◀ Anterior", "◀ Anterior"],
  "Next ▶": ["Weiter ▶", "Dalej ▶", "Après ▶", "Siguiente ▶", "Seguinte ▶"],
  "Entries": ["Einträge", "Wpisy", "Entrées", "Registros", "Registos"],
  "Download Edited": ["Änderungen herunterladen", "Pobierz zmiany", "Télécharger la copie", "Descargar copia", "Transferir cópia"],
  "Upload Edited": ["Auf Gerät übertragen", "Wyślij na urządzenie", "Envoyer à l’appareil", "Enviar al dispositivo", "Enviar para o dispositivo"],
  "edited": ["bearbeitet", "zmieniono", "modifié", "modificado", "alterado"],
  "Entries use local time. Charts use device time (CET/CEST).": ["Einträge in Ortszeit. Diagramme in Gerätezeit (MEZ/MESZ).", "Wpisy według czasu lokalnego. Wykresy według czasu urządzenia (CET/CEST).", "Entrées en heure locale. Graphiques à l’heure de l’appareil (CET/CEST).", "Registros en hora local. Gráficos en hora del dispositivo (CET/CEST).", "Registos na hora local. Gráficos na hora do dispositivo (CET/CEST)."],
  "Edit entry": ["Eintrag bearbeiten", "Edytuj wpis", "Modifier l’entrée", "Editar registro", "Editar registo"],
  "Date": ["Datum", "Data", "Date", "Fecha", "Data"],
  "Time": ["Uhrzeit", "Godzina", "Heure", "Hora", "Hora"],
  "Date/Time": ["Datum/Zeit", "Data i czas", "Date/heure", "Fecha/hora", "Data/hora"],
  "Prayer": ["Gebet", "Modlitwa", "Prière", "Oración", "Oração"],
  "Part": ["Teil", "Część", "Partie", "Parte", "Parte"],
  "Intent": ["Anliegen", "Intencja", "Intention", "Intención", "Intenção"],
  "Intention": ["Anliegen", "Intencja", "Intention", "Intención", "Intenção"],
  "Actions": ["Aktionen", "Opcje", "Actions", "Acciones", "Ações"],
  "Cancel": ["Abbrechen", "Anuluj", "Annuler", "Cancelar", "Cancelar"],
  "Save": ["Speichern", "Zapisz", "Enregistrer", "Guardar", "Guardar"],
  "Edit": ["Bearbeiten", "Edytuj", "Modifier", "Editar", "Editar"],
  "Delete": ["Löschen", "Usuń", "Supprimer", "Borrar", "Apagar"],
  "None": ["Keine", "Brak", "Aucun", "Ninguno", "Nenhum"],
  "Joyful": ["Freudenreiche", "Radosne", "Joyeux", "Gozosos", "Gozosos"],
  "Sorrowful": ["Schmerzhafte", "Bolesne", "Douloureux", "Dolorosos", "Dolorosos"],
  "Glorious": ["Glorreiche", "Chwalebne", "Glorieux", "Gloriosos", "Gloriosos"],
  "Luminous": ["Lichtreiche", "Światła", "Lumineux", "Luminosos", "Luminosos"],
  "Divine Mercy": ["Göttliche Barmherzigkeit", "Miłosierdzie Boże", "Miséricorde divine", "Divina Misericordia", "Divina Misericórdia"],
  "Chaplet of Peace": ["Friedenskrone", "Koronka pokoju", "Chapelet de la paix", "Coronilla de la paz", "Terço da paz"],
  "Other": ["Sonstige", "Inne", "Autres", "Otros", "Outros"],
  "Complete": ["Vollständig", "Całość", "Complet", "Completo", "Completo"],
  "Date unavailable": ["Ohne Datum", "Brak daty", "Sans date", "Sin fecha", "Sem data"],
  "device time was not set": ["Uhr nicht gestellt", "Nie ustawiono zegara", "Heure non réglée", "Reloj sin ajustar", "Relógio por ajustar"],
  "invalid timestamp": ["Ungültige Zeit", "Błędny czas", "Heure invalide", "Hora no válida", "Hora inválida"],
  "Delete this entry?": ["Eintrag löschen?", "Usunąć wpis?", "Supprimer cette entrée ?", "¿Borrar este registro?", "Apagar este registo?"],
  "Delete history.bin (truncate)?": ["Den gesamten Verlauf auf dem Gerät löschen?", "Usunąć całą historię na urządzeniu?", "Supprimer tout l’historique de l’appareil ?", "¿Borrar todo el historial del dispositivo?", "Apagar todo o histórico do dispositivo?"],
  "Create new empty history.bin?": ["Geräteverlauf durch eine leere Datei ersetzen?", "Zastąpić historię pustym plikiem?", "Remplacer l’historique par un fichier vide ?", "¿Reemplazar el historial por un archivo vacío?", "Substituir o histórico por um ficheiro vazio?"],
  "Discard local changes?": ["Lokale Änderungen verwerfen?", "Odrzucić zmiany lokalne?", "Abandonner les modifications locales ?", "¿Descartar cambios locales?", "Descartar alterações locais?"],
  "Overwrite device history? Keep a backup first.": ["Verlauf auf dem Gerät überschreiben? Sichere zuvor das Original.", "Nadpisać historię na urządzeniu? Najpierw wykonaj kopię.", "Écraser l’historique de l’appareil ? Gardez d’abord une copie.", "¿Sobrescribir el historial del dispositivo? Guarda antes una copia.", "Substituir o histórico do dispositivo? Guarde primeiro uma cópia."],
  "Choose a complete history.bin file.": ["Bitte eine vollständige history.bin auswählen.", "Wybierz pełny plik history.bin.", "Sélectionnez un fichier history.bin complet.", "Selecciona un archivo history.bin completo.", "Selecione um ficheiro history.bin completo."],
  "Device disconnected.": ["Gerät getrennt.", "Rozłączono urządzenie.", "Appareil déconnecté.", "Dispositivo desconectado.", "Dispositivo desligado."],
  "Access denied on device.": ["Zugriff am Gerät abgelehnt.", "Urządzenie odmówiło dostępu.", "Accès refusé sur l’appareil.", "Acceso denegado en el dispositivo.", "Acesso recusado no dispositivo."],
  "Device confirmation timed out.": ["Zeit für Gerätefreigabe abgelaufen.", "Upłynął czas na potwierdzenie.", "Délai de confirmation dépassé.", "Se agotó el tiempo de confirmación.", "Tempo de confirmação esgotado."],
  "Web Bluetooth unavailable. Open a local history.bin or use a compatible browser.": ["Web Bluetooth fehlt. Öffne eine lokale history.bin oder nutze einen kompatiblen Browser.", "Brak Web Bluetooth. Otwórz lokalny plik history.bin lub użyj zgodnej przeglądarki.", "Web Bluetooth indisponible. Ouvrez un fichier history.bin local ou utilisez un navigateur compatible.", "Web Bluetooth no disponible. Abre un archivo history.bin local o usa un navegador compatible.", "Web Bluetooth indisponível. Abra um ficheiro history.bin local ou utilize um navegador compatível."],
  "No data yet. Open a local file or refresh the device first.": ["Öffne zuerst eine Datei oder aktualisiere den Geräteverlauf.", "Otwórz plik lub odśwież historię urządzenia.", "Ouvrez un fichier ou actualisez l’appareil.", "Abre un archivo o actualiza el dispositivo.", "Abra um ficheiro ou atualize o dispositivo."],
  "History transfer timed out.": ["Zeitüberschreitung bei der Übertragung.", "Przekroczono czas przesyłania.", "Délai de transfert dépassé.", "Se agotó el tiempo de transferencia.", "Tempo de transferência esgotado."],
  "Expected complete five-byte history records.": ["Es sind vollständige 5-Byte-Einträge erforderlich.", "Wymagane są pełne wpisy po 5 bajtów.", "Entrées complètes de 5 octets requises.", "Se requieren registros completos de 5 bytes.", "São necessários registos completos de 5 bytes."],
  "Device reported an incorrect history size.": ["Das Gerät meldet eine falsche Dateigröße.", "Urządzenie zgłosiło nieprawidłowy rozmiar.", "Taille de fichier incorrecte sur l’appareil.", "El dispositivo indica un tamaño incorrecto.", "O dispositivo indicou um tamanho incorreto."],
  "Device is not ready.": ["Gerät nicht bereit.", "Urządzenie nie jest gotowe.", "Appareil indisponible.", "Dispositivo no disponible.", "Dispositivo indisponível."],
  "Device confirmed": ["Vom Gerät bestätigt", "Potwierdzono", "Confirmé par l’appareil", "Confirmado por el dispositivo", "Confirmado pelo dispositivo"],
  "Received and verified": ["Empfangen und geprüft", "Odebrano i sprawdzono", "Reçu et vérifié", "Recibido y verificado", "Recebido e verificado"],
  "Downloading": ["Empfang", "Pobieranie", "Réception", "Descargando", "A transferir"],
  "Uploading": ["Übertragung", "Wysyłanie", "Envoi", "Enviando", "A enviar"],
  "Decades": ["Gesätzchen", "Dziesiątki", "Dizaines", "Decenas", "Dezenas"],
  "Chaplets": ["Kronen", "Koronki", "Chapelets", "Coronillas", "Terços"],
  "Undated": ["Ohne Datum", "Bez daty", "Sans date", "Sin fecha", "Sem data"],
  "Choose a valid date between 2020 and 2099.": ["Bitte ein gültiges Datum zwischen 2020 und 2099 wählen.", "Wybierz prawidłową datę od 2020 do 2099.", "Choisissez une date entre 2020 et 2099.", "Elige una fecha entre 2020 y 2099.", "Selecione uma data entre 2020 e 2099."],
  "Language": ["Sprache", "Język", "Langue", "Idioma", "Idioma"],
  "Transfer failed": ["Übertragung fehlgeschlagen", "Błąd przesyłania", "Échec du transfert", "Error de transferencia", "Erro de transferência"],
  "History download rejected": ["Download abgelehnt", "Odrzucono pobieranie", "Téléchargement refusé", "Descarga rechazada", "Transferência recusada"],
  "Another transfer is in progress.": ["Eine Übertragung läuft bereits.", "Trwa przesyłanie.", "Un transfert est en cours.", "Hay una transferencia en curso.", "Transferência em curso."],
  "BLE packet size too small.": ["BLE-Paket zu klein.", "Za mały pakiet BLE.", "Paquet BLE trop petit.", "Paquete BLE demasiado pequeño.", "Pacote BLE demasiado pequeno."],
  "Connect to upload edited entries": ["Zum Übertragen verbinden", "Połącz, aby wysłać wpisy", "Connectez-vous pour envoyer", "Conecta para enviar", "Ligue para enviar"],
};

function languagePicker() {
  const selector = document.querySelector<HTMLSelectElement>('#language');
  if (!selector) return;
  const root = document.documentElement;
  let preferred = navigator.language.slice(0,2);
  try { preferred = localStorage.getItem('sr_lang') || preferred; } catch { /* Optional. */ }
  const requested = new URLSearchParams(location.search).get('lang');
  if (requested && (requested === 'en' || languages.includes(requested))) preferred = requested;
  selector.value = languages.includes(preferred) ? preferred : 'en';
  const labels = new Map<Text,string>();
  for (const element of document.querySelectorAll('header button,main button,main h2,main label,main option,#entriesDirty,#entryHint,dialog h3,dialog button,dialog label,dialog label span')) {
    for (const child of element.childNodes) {
      if (child instanceof Text && child.data.trim()) labels.set(child,child.data.trim());
    }
  }
  function apply(lang: string) {
    const index = languages.indexOf(lang);
    const translate = (key: string) => messages[key]?.[index] ?? key;
    root.lang = lang;
    for (const [node,original] of labels) node.data = translate(original);
    document.title = 'Smart Rosary · ' + translate('History Editor');
    for (const id of ['titleTxt','historyHeading']) document.getElementById(id)!.textContent = translate('History Editor');
    selector?.setAttribute('aria-label',translate('Language'));
    document.dispatchEvent(new CustomEvent('history-language',{detail:translate}));
  }
  apply(selector.value);
  selector.addEventListener('change',()=>{
    try { localStorage.setItem('sr_lang',selector.value); } catch { /* Optional. */ }
    apply(selector.value);
  });
}
