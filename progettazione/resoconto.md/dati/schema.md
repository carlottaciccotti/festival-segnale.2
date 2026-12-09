# Scheda dati — Festival Segnale

## Fonte dei dati

Gli eventi e le sedi sono conservati in un foglio Google pubblicato sul web. Il Programma legge le schede `eventi` e `sedi` in formato CSV. I file JSON nella cartella `dati/` restano come copia, ma la pagina Programma non li legge.

- CSV eventi: https://docs.google.com/spreadsheets/d/e/2PACX-1vRixsogqFlKttQTJAwAJMS9MjRmbcKO0SQjVWrnNf6X5Dc1qjXUG76uWqI76GwgB1H0S3VYF_ELTwN6/pub?gid=2098463569&single=true&output=csv
- CSV sedi: https://docs.google.com/spreadsheets/d/e/2PACX-1vRixsogqFlKttQTJAwAJMS9MjRmbcKO0SQjVWrnNf6X5Dc1qjXUG76uWqI76GwgB1H0S3VYF_ELTwN6/pub?gid=876752746&single=true&output=csv

Il foglio è pubblicato in lettura: chiunque abbia gli indirizzi CSV può leggere i dati. Chi aggiorna gli eventi o le sedi lo fa nel foglio Google, non modificando i JSON e senza dover pubblicare un commit per ogni aggiornamento.

## Entità e campi

Nel CSV tutti i valori sono testo. I formati indicati sotto descrivono il significato atteso dei valori.

### Evento

| Campo | Significato e formato atteso | Esempio |
|---|---|---|
| `id` | Identificatore, testo numerico univoco | `1` |
| `titolo` | Testo | `Lettere in movimento` |
| `data` | Data in formato `AAAA-MM-GG` | `2026-06-12` |
| `orario` | Ora in formato `HH:MM` | `10:00` |
| `categoria` | Testo | `Incontro` |
| `descrizione` | Testo | `Come cambia un messaggio quando cambiano le lettere?...` |
| `immagine` | Percorso testuale dell'immagine | `assets/lettere-in-movimento.svg` |
| `immagine_alt` | Testo alternativo | `Lettere geometriche disposte su una griglia` |
| `sede_id` | Identificatore della sede, testo numerico | `1` |

### Sede

| Campo | Significato e formato atteso | Esempio |
|---|---|---|
| `id` | Identificatore, testo numerico univoco | `1` |
| `nome` | Testo | `Officina Nord — Sede centrale` |
| `indirizzo` | Testo | `Corso Duca degli Abruzzi 24, Torino` |

## Chiavi e relazione

La chiave primaria di `Evento` è `id`: identifica univocamente ciascun evento. La chiave primaria di `Sede` è `id`: identifica univocamente ciascuna sede. Nel CSV gli identificatori sono testi numerici.

Una sede può ospitare più eventi; ogni evento si svolge in una sede. `Evento.sede_id` fa riferimento a `Sede.id`. Se l'identificatore non corrisponde a una sede, il Programma mostra «Sede da definire».

## Quantità

I dati attuali comprendono sei eventi e tre sedi.

## Aggiornamento dei dati

Chi cura i contenuti aggiorna le righe nelle schede `eventi` e `sedi` del foglio Google. Il Programma legge i dati dagli indirizzi CSV pubblicati; i JSON in `dati/` restano come copia e non sono usati dalla pagina.

## Che cosa mostra la pagina

La pagina Programma mostra le schede degli eventi con data, orario, categoria, titolo, descrizione e immagine. Il nome della sede viene ricavato dai dati delle sedi attraverso `sede_id`. Se non ci sono eventi, compare un messaggio dedicato; se il caricamento dei CSV non riesce, compare un messaggio d'errore.

## Schema Evento–Sede

```mermaid
erDiagram
    SEDE ||--o{ EVENTO : ospita
    SEDE {
        string id PK
        string nome
        string indirizzo
    }
    EVENTO {
        string id PK
        string titolo
        string data
        string orario
        string categoria
        string descrizione
        string immagine
        string immagine\_alt
        string sede\_id FK
    }
