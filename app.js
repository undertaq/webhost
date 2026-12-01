import { openStorage, read, write } from "./storage.js";

const byId = (id) => document.getElementById(id);
const notesList = byId("notes");
const noteForm = byId("note-form");
const title = byId("title");
const body = byId("body");
const saveNote = byId("save-note");
const newNote = byId("new-note");
const noteStatus = byId("note-status");
const offlineStatus = byId("offline-status");
const openSettings = byId("open-settings");
const closeSettings = byId("close-settings");
const settingsDialog = byId("settings");
const settingsForm = byId("settings-form");
const theme = byId("theme");
const textSize = byId("text-size");
const saveSettings = byId("save-settings");
const settingsStatus = byId("settings-status");
const systemTheme = matchMedia("(prefers-color-scheme: dark)");
const dateFormat = new Intl.DateTimeFormat("zh-TW", {
  month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit",
});

let database;
let notes = [];
let currentNote = null;
let settings = { theme: "light", textSize: "normal" };
let savingNote = false;
let savingSettings = false;

function setStatus(element, message, error = false) {
  element.textContent = message;
  element.dataset.error = String(error);
}

function saveError(error) {
  return error?.name === "QuotaExceededError"
    ? "裝置的網站儲存空間不足，請釋出空間後重試。"
    : "無法儲存，請稍後重試。";
}

function hasChanges() {
  return title.value !== (currentNote?.title ?? "") || body.value !== (currentNote?.body ?? "");
}

function warnBeforeLeaving(event) {
  event.preventDefault();
  event.returnValue = true;
}

function updateEditorControls() {
  const changed = hasChanges();
  saveNote.disabled = savingNote || !changed || !(title.value.trim() || body.value.trim());
  newNote.disabled = savingNote;
  title.readOnly = savingNote;
  body.readOnly = savingNote;
  if (changed) window.addEventListener("beforeunload", warnBeforeLeaving);
  else window.removeEventListener("beforeunload", warnBeforeLeaving);
}

function renderNotes() {
  byId("empty-list").hidden = notes.length > 0;
  const items = notes.map((note) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "note-link";
    if (note.id === currentNote?.id) button.setAttribute("aria-current", "true");
    const name = document.createElement("strong");
    name.textContent = note.title || "未命名筆記";
    const updated = document.createElement("span");
    updated.textContent = dateFormat.format(note.updatedAt);
    button.append(name, updated);
    button.addEventListener("click", () => chooseNote(note));
    item.append(button);
    return item;
  });
  notesList.replaceChildren(...items);
}

function showNote(note) {
  currentNote = note;
  title.value = note?.title ?? "";
  body.value = note?.body ?? "";
  setStatus(noteStatus, note ? "已儲存於此裝置" : "新筆記");
  updateEditorControls();
  renderNotes();
}

function chooseNote(note) {
  if (savingNote || (note && note.id === currentNote?.id)) return;
  if (hasChanges() && !window.confirm("這篇筆記有未儲存的變更。要捨棄變更嗎？")) return;
  showNote(note);
  title.focus();
}

function applySettings() {
  document.documentElement.dataset.theme = settings.theme === "system"
    ? (systemTheme.matches ? "dark" : "light")
    : settings.theme;
  document.documentElement.dataset.textSize = settings.textSize;
}

newNote.addEventListener("click", () => chooseNote(null));
noteForm.addEventListener("input", () => {
  setStatus(noteStatus, hasChanges() ? "尚未儲存" : currentNote ? "已儲存於此裝置" : "新筆記");
  updateEditorControls();
});

noteForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (saveNote.disabled) return;
  savingNote = true;
  updateEditorControls();
  setStatus(noteStatus, "儲存中…");

  try {
    const note = {
      id: currentNote?.id ?? crypto.getRandomValues(new Uint32Array(4)).join("-"),
      title: title.value.trim(),
      body: body.value,
      updatedAt: Date.now(),
    };
    await write(database, "notes", note);
    notes = [note, ...notes.filter((item) => item.id !== note.id)];
    showNote(note);
  } catch (error) {
    setStatus(noteStatus, saveError(error), true);
  } finally {
    savingNote = false;
    updateEditorControls();
  }
});

openSettings.addEventListener("click", () => {
  theme.value = settings.theme;
  textSize.value = settings.textSize;
  setStatus(settingsStatus, "");
  settingsDialog.showModal();
});
closeSettings.addEventListener("click", () => settingsDialog.close());
settingsDialog.addEventListener("cancel", (event) => {
  if (savingSettings) event.preventDefault();
});
settingsForm.addEventListener("input", () => setStatus(settingsStatus, "尚未儲存"));
settingsForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (savingSettings) return;
  const updatedSettings = { theme: theme.value, textSize: textSize.value };
  savingSettings = true;
  saveSettings.disabled = closeSettings.disabled = theme.disabled = textSize.disabled = true;
  setStatus(settingsStatus, "儲存中…");
  try {
    await write(database, "settings", updatedSettings, "preferences");
    settings = updatedSettings;
    applySettings();
    setStatus(settingsStatus, "設定已儲存於此裝置");
  } catch (error) {
    setStatus(settingsStatus, saveError(error), true);
  } finally {
    savingSettings = false;
    saveSettings.disabled = closeSettings.disabled = theme.disabled = textSize.disabled = false;
  }
});
systemTheme.addEventListener("change", applySettings);

async function loadStorage() {
  try {
    database = await openStorage();
    const [savedNotes, savedSettings] = await Promise.all([
      read(database, "notes"),
      read(database, "settings", "preferences"),
    ]);
    notes = savedNotes.sort((left, right) => right.updatedAt - left.updatedAt);
    settings = savedSettings ?? settings;
    applySettings();
    title.disabled = body.disabled = openSettings.disabled = false;
    showNote(notes[0] ?? null);
  } catch {
    setStatus(noteStatus, "無法開啟本機資料庫。請確認瀏覽器允許網站儲存，然後重新載入。", true);
  }
}

function updateOfflineStatus() {
  offlineStatus.textContent = navigator.onLine ? "已可離線使用" : "目前離線";
}

async function prepareOffline() {
  if (!("serviceWorker" in navigator)) {
    offlineStatus.textContent = "離線模式需要 HTTPS 或本機瀏覽";
    return;
  }
  try {
    const registration = await navigator.serviceWorker.register("./sw.js");
    if (registration.installing) {
      const worker = registration.installing;
      worker.addEventListener("statechange", () => {
        if (worker.state === "redundant" && !registration.active) {
          offlineStatus.textContent = "離線準備失敗，請重新載入";
        }
      });
    }
    await navigator.serviceWorker.ready;
    updateOfflineStatus();
    window.addEventListener("online", updateOfflineStatus);
    window.addEventListener("offline", updateOfflineStatus);
  } catch {
    offlineStatus.textContent = "離線準備失敗，請重新載入";
  }
}

loadStorage();
prepareOffline();
