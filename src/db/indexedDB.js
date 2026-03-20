const DB_NAME = "SoulPetDB";
const DB_VERSION = 1;

let _db = null;

async function openDB() {
  if (_db) return _db;
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);

    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains("pet")) {
        db.createObjectStore("pet", { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains("history")) {
        db.createObjectStore("history", { keyPath: "timestamp" });
      }
    };

    req.onsuccess = () => {
      _db = req.result;
      resolve(_db);
    };
    req.onerror = () => reject(req.error);
  });
}

// ---- PET ----

export async function dbSavePet(petData) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("pet", "readwrite");
    tx.objectStore("pet").put({ ...petData, id: "main" });
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
}

export async function dbLoadPet() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("pet", "readonly");
    const req = tx.objectStore("pet").get("main");
    req.onsuccess = () => resolve(req.result ?? null);
    req.onerror = () => reject(req.error);
  });
}

export async function dbDeletePet() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("pet", "readwrite");
    tx.objectStore("pet").delete("main");
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
}

// ---- HISTORY ----

export async function dbSaveInteraction(entry) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("history", "readwrite");
    tx.objectStore("history").put(entry);
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
}

export async function dbLoadHistory() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("history", "readonly");
    const req = tx.objectStore("history").getAll();
    req.onsuccess = () => resolve(req.result ?? []);
    req.onerror = () => reject(req.error);
  });
}
