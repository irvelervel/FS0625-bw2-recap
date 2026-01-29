// il metodo FETCH serve a inizializzare in una pagina HTML una HTTP REQUEST.
// le HTTP REQUEST sono delle comunicazioni che viaggiano DA CLIENT A SERVER.
// un SERVER è un computer dislocato da qualche parte nel mondo che gestisce le richieste
// dei CLIENT e amministra dei DATI in un PERSISTENT STORAGE (database).

// una HTTP REQUEST può servire per:
// - chiedere al server dei dati (GET)
// - chiedere al server di creare una nuova risorsa  (POST)
// - chiedere al server di modificare una risorsa esistente  (PUT)
// - chiedere al server di eliminare una risorsa (DELETE)

// queste sono le 4 operazioni possibili del persistent storage (CRUD)

// se la nostra HTTP REQUEST viene processata correttamente, il server risponderà con una
// HTTP RESPONSE -> torna indietro un codice numero con il resoconto dell'operazione (200 se è ok,
// 400 se la REQUEST non andava bene, 401 se non eravamo autorizzati ecc -> vedi http.cat)
// e, potenzialmente, dei dati in formato JSON

// i server gestistono le HTTP REQUEST inviate dai client con delle API
// una API può esporre uno o più ENDPOINTS -> degli URL su cui indirizzare le vostre HTTP REQUEST
// le API si possono creare in tanti modi, ma quello più standard e diffuso viene chiamato REST
// -> RESTful API

// le API RESTful condividono molti principi in comune:
// ad es. c'è sempre un endpoint definito "generico" a cui poi può venire concatenato un ID
// se l'operazione che dobbiamo fare coinvolge una risorsa nello specifico

// esempi:
// una chiamata con metodo GET (per ottenere dei dati) può venire indirizzata all'endpoint
// "generico" se volete ottenere un array di risultati (es. GET su /users)
// però nell'architettura REST è anche possibile fare una GET su un endpoint "specifico",
// dotato di id; in questo modo otterreste NON tutti gli utenti ma i dettagli di un utente
// specifico (es. /users/1)

// una chiamata con metodo POST (per creare un utente) nell'architettura REST si può fare
// solamente sull'endpoint "generico" (es. /users)

// una chiamata con metodo PUT (per modificare un utente) nell'architettura REST si può fare
// solamente sull'endpoint "specifico" (es. /users/1)

// una chiamata con metodo DELETE (per eliminare un utente) nell'architettura REST si può fare
// solamente sull'endpoint "specifico" (es. /users/1)

// il metodo fetch in JS è un metodo ASINCRONO -> il modo più moderno e diffuso in JS per lavorare
// con i metodi asincroni sono le PROMISE
// una PROMISE è un oggetto JS che rappresenta l'esecuzione di un'operazione asincrona in 3 fasi:
// - pending (c'è sempre)
// - fulfilled (esito positivo)
// - rejected (esito negativo)

// nel linguaggio JS una Promise si "aspetta" nei suoi due possibili finali con i metodo
// .then()
// .catch()

// ESEMPI DI UTILIZZO PRATICO DI FETCH NELLE 4 OPERAZIONI DEL PERISTANT STORAGE

const genericEndpoint = 'https://strive-school.herokuapp.com/api/users'
// questo endpoint non funziona, è solo di prova!

// GET di TUTTI gli UTENTI
const getUsers = function () {
  fetch(genericEndpoint)
    .then((response) => {
      // response è un oggetto JS con dentro proprietà come status -> http.cat
      // o come "ok", che con un valore booleano riassume l'esito dell'operazione (true/false)
      // però nella response NON troverete immediatamente il JSON della risposta; nel caso vi serva
      // come in questo caso, dove dobbiamo ricevere una lista di utenti, dovete estrapolarlo a mano
      // utilizzando un metodo response.json() -> che però è asincrono anche lui, torna una Promise
      // e quindi va aspettato con un .then() e un .catch() -> quest'ultimo lo ricicliamo dalla gestione
      // della Promise precedente (fetch)
      if (response.ok) {
        return response.json()
      } else {
        throw new Error('problema nella response')
      }
    })
    .then((users) => {
      // users rappresenta il dato estrapolato dal JSON (se state lavorando con API RESTful sarà
      // probabilmente un array di oggetti)
      // ricordatevi che users è disponibile SOLAMENTE in questo blocco di codice
    })
    .catch((err) => {
      console.log(err)
    })
}

// GET per UN UTENTE
const id = '1'
fetch(genericEndpoint + '/' + id)
  .then((response) => {
    if (response.ok) {
      return response.json()
    } else {
      throw new Error('errore nella response')
    }
  })
  .then((singleUser) => {
    // qui dentro avete a disposizione l'utente singolo
  })
  .catch((err) => {
    console.log(err)
  })

// POST per CREARE 1 UTENTE
fetch(genericEndpoint, {
  // qui adesso dichiariamo i valori per rendere la nostra chiamata una POST
  method: 'POST',
  body: JSON.stringify({
    // come sia fatto questo oggetto da inviare alle API ve lo dirà il backender
  }),
  headers: {
    'Content-Type': 'application/json',
  },
})
  .then((response) => {
    if (response.ok) {
      // avete la certezza che l'utente sia stato creato con successo
    } else {
      throw new Error('errore nella response')
    }
  })
  .catch((err) => {
    console.log(err)
  })

// eventId è un parametro della barra degli indirizzi
if (eventId) {
  // -> MODIFICA
  // metodo da usare è PUT
  // endpoint da usare era quello SPECIFICO (con id)
} else {
  // -> CREAZIONE EX NOVO
  // metodo da usare è POST
  // endpoint da usare era quello GENERICO
}

// PUT per MODIFICARE 1 UTENTE
fetch(genericEndpoint + '/' + id, {
  // qui adesso dichiariamo i valori per rendere la nostra chiamata una POST
  method: 'PUT',
  body: JSON.stringify({
    // come sia fatto questo oggetto da inviare alle API ve lo dirà il backender
  }),
  headers: {
    'Content-Type': 'application/json',
  },
})
  .then((response) => {
    if (response.ok) {
      //   avete la certezza che l'utente sia stato modificato con successo
    } else {
      throw new Error('errore nella response')
    }
  })
  .catch((err) => {
    console.log(err)
  })

// DELETE per ELIMINARE 1 UTENTE
fetch(genericEndpoint + '/' + id, {
  // qui adesso dichiariamo i valori per rendere la nostra chiamata una POST
  method: 'DELETE',
})
  .then((response) => {
    if (response.ok) {
      // avete la certezza che l'utente sia stato eliminato con successo
    } else {
      throw new Error('errore nella response')
    }
  })
  .catch((err) => {
    console.log(err)
  })
