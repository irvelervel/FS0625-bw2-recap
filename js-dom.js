// SELETTORI DEL DOM PIÙ UTILIZZATI

// l'utilizzo di un metodo o di un altro per selezionare uno o più elementi del DOM dipende
// dalla circostanza:

// metodi "classici":
// 1) getElementByID
// getElementById serve a selezionare UNO ed un unico riferimento nel DOM, sfruttando il fatto
// che ogni elemento nella pagina è dotato di un ID univoco
// getElementById può tornare 2 cose: un elemento della pagina oppure null
const t = document.getElementById('title') // tornerebbe un riferimento all'h2 presente nella pagina
const tt = document.getElementById('stefano') // non viene trovato, il metodo torna null
console.log(t) // <h2>Titolo di prova</h2>
console.log(tt) // null

// 2) getElementsByClassName
// getElementsByClassName serve a selezionare UNO o PIÙ elementi nella pagina sfruttando il fatto
// che possano avere delle classi CSS applicate (un valore all'attributo "class")

const lis = document.getElementsByClassName('list-element') // un "array" di 3 <li>
lis[0] // il primo li
lis[1] // il secondo li
lis[2] // il terzo li

const title = document.getElementsByClassName('main-title') // un "array" di 1 <h1>
// [ <h1> ]
title[0].innerText = 'CIAO'

const z = document.getElementsByClassName('stefano') // un "array" ma di 0 elementi -> [ ]
// z è [ ]

// 3) getElementsByTagName
// getElementsByTagName serve a selezionare UNO o PIÙ elementi nella pagina sfruttando il fatto
// che possano avere lo stesso tag es. <ul>, <div>, <h3> etc.

const pis = document.getElementsByTagName('p') // un "array" di 3 <p>
pis[0] // il primo <p>
pis[1] // il secondo <p>
pis[2] // il terzo <p>

const articles = document.getElementsByTagName('article') // un "array" di 0 elementi

// getElementsByClassName e getElementsByTagName ritornano delle HTMLCollection. Queste sono
// delle "strutture dati iterabile" -simili- agli array, ma a differenze delle loro controparti
// NON sono dotati di molti metodi -> su HTMLCollection non si può fare forEach, map, filter, reduce...
// però sono comunque ciclabili con un classico for e gli elementi al loro interno sono sempre
// identificati tramite indice es. [0], [1], [2] etc.

// metodi "moderni":
// 4) querySelector
// querySelector serve a recuperare un riferimento ad un elemento nella pagina fornendo un selettore
// CSS valido. Passate a querySelector la stringa del selettore che avreste utilizzato in CSS per
// selezionarlo.
const liImpestato = document.querySelector('header div ol .list-element')

// querySelector è un metodo potentissimo che vi ritorna O il primo elemento per cui il selettore
// fornito è funzionante oppure null.
// serve a scovare elementi particolarmente nascososti o difficili da recuperare perchè non hanno
// id, classi, tag particolari etc.

// 5) querySelectorAll
// querySelectorAll serve a recuperare uno o più riferimenti ad elementi nella pagina fornendo
// un selettore CSS valido. Passate a querySelectorAll la stringa del selettore che avreste
// utilizzato in CSS per selezionarlo.
// querySelectorAll torna una NodeList di elementi recuperati dalla pagina. Questa è
// una "struttura dati iterabile" -simili- agli array, ma a differenze delle loro controparti
// NON sono dotati di molti metodi -> su NodeList non si può fare map, filter, reduce... ma si
// può fare forEacth. sono inoltre ciclabili con un classico for e gli elementi al loro interno
// sono sempre identificati tramite indice es. [0], [1], [2] etc.

const liImpestati = document.querySelectorAll('header div ol .list-element')
liImpestati[0]
liImpestati[1]

const users = [
  {
    name: 'John',
    age: 25,
  },
  {
    name: 'Jack',
    age: 20,
  },
]

users[0].age // 25
users[1].age // 20

users.age
users['age']

let prezzo = null
prezzo = 10

//
users.length // 2
users.age // undefined -> nessuno ha scritto cosa valeva users.age

const io = {
  name: 'Stefano',
  role: 'Teacher',
}

io.age // undefined

const a = 4
//

const square = function (a) {
  // se la invocate con square() senza parametri,
  // a diventa undefined
  return a * a // undefined * undefined
}

square() // NaN

//

// EVENT LISTENERS
// su tutti gli elementi della pagina è possibile assegnare delle "trappole per eventi".
// un "evento" nel DOM è una situazione scatenata tipicamente da un intervento dell'utente
// o da particolari circostanze predefinite (es. caricamento della pagina).

// ci sono 3 modi per applicare un event listener ad un elemento della pagina:
// 1) direttamente sull'HTML del documento
const eseguimi = function (e) {
  console.log('mi hai cliccato', e)
  // e.target può aiutarvi a capire quale elemento abbia scatenato l'evento
}

// 2) tramite JS e il metodo addEventListener
// pis[2] era il terzo paragrafo
const handleClick = function (e) {
  console.log('cliccato', e)
}

pis[2].addEventListener('click', handleClick)

// 3) tramite JS e i metodi onclick, onscroll, onkeyup etc.
title[0].onclick = function (e) {
  console.log('CLICCATO TITOLO')
}
