const messaggio = document.getElementById("messaggio-eventi");
const griglia = document.getElementById("event-grid");

const URL_EVENTI =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vRixsogqFlKttQTJAwAJMS9MjRmbcKO0SQjVWrnNf6X5Dc1qjXUG76uWqI76GwgB1H0S3VYF_ELTwN6/pub?gid=2098463569&single=true&output=csv";

const URL_SEDI =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vRixsogqFlKttQTJAwAJMS9MjRmbcKO0SQjVWrnNf6X5Dc1qjXUG76uWqI76GwgB1H0S3VYF_ELTwN6/pub?gid=876752746&single=true&output=csv";

function mostraMessaggio(testo) {
  messaggio.textContent = testo;
}

function leggiCSV(url) {
  return new Promise((resolve, reject) => {
    Papa.parse(url, {
      download: true,
      header: true,
      dynamicTyping: false,
      skipEmptyLines: true,
      complete: (risultato) => {
        if (risultato.errors.length > 0) {
          reject(new Error("Errore durante la lettura di un CSV."));
          return;
        }

        resolve(risultato.data);
      },
      error: reject
    });
  });
}

function formattaData(data) {
  const [anno, mese, giorno] = data.split("-").map(Number);
  const dataLocale = new Date(anno, mese - 1, giorno);

  return dataLocale.toLocaleDateString("it-IT", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });
}

function creaScheda(evento, sediPerId) {
  const scheda = document.createElement("article");
  scheda.className = "event-card";

  const immagine = document.createElement("img");
  immagine.src = evento.immagine;
  immagine.alt = evento.immagine_alt;
  immagine.width = 900;
  immagine.height = 600;

  const corpo = document.createElement("div");
  corpo.className = "event-body";

  const meta = document.createElement("p");
  meta.className = "event-meta";

  const giorno = formattaData(evento.data);
  const giornoMaiuscolo =
    giorno.charAt(0).toLocaleUpperCase("it-IT") + giorno.slice(1);

  meta.textContent =
    `${giornoMaiuscolo} · ${evento.orario} · ${evento.categoria}`;

  const titolo = document.createElement("h3");
  titolo.textContent = evento.titolo;

  const descrizione = document.createElement("p");
  descrizione.textContent = evento.descrizione;

  const luogo = document.createElement("p");
  luogo.className = "event-place";

  const etichetta = document.createElement("strong");
  etichetta.textContent = "Sede:";

  const sede = sediPerId.get(evento.sede_id);
  luogo.append(etichetta, ` ${sede ? sede.nome : "Sede da definire"}`);

  corpo.append(meta, titolo, descrizione, luogo);
  scheda.append(immagine, corpo);

  return scheda;
}

async function caricaProgramma() {
  try {
    const [eventi, sedi] = await Promise.all([
      leggiCSV(URL_EVENTI),
      leggiCSV(URL_SEDI)
    ]);

    if (eventi.length === 0) {
      mostraMessaggio("Al momento non ci sono eventi in programma.");
      return;
    }

    const sediPerId = new Map(sedi.map((sede) => [sede.id, sede]));

    griglia.replaceChildren(
      ...eventi.map((evento) => creaScheda(evento, sediPerId))
    );
    messaggio.textContent = "";
  } catch (errore) {
    console.error("Errore nel caricamento del programma:", errore);
    mostraMessaggio(
      "Non è stato possibile caricare il programma. Riprova più tardi."
    );
  }
}

caricaProgramma();
