const airports = {

"BOG":{name:"El Dorado",city:"Bogotá",lat:4.7016,lon:-74.1469},
"MDE":{name:"José María Córdova",city:"Medellín",lat:6.1645,lon:-75.4231},
"EOH":{name:"Olaya Herrera",city:"Medellín",lat:6.2205,lon:-75.5906},
"CLO":{name:"Alfonso Bonilla Aragón",city:"Cali",lat:3.5432,lon:-76.3816},
"CTG":{name:"Rafael Núñez",city:"Cartagena",lat:10.4424,lon:-75.5130},
"BAQ":{name:"Ernesto Cortissoz",city:"Barranquilla",lat:10.8896,lon:-74.7808},
"SMR":{name:"Simón Bolívar",city:"Santa Marta",lat:11.1196,lon:-74.2306},
"ADZ":{name:"Gustavo Rojas Pinilla",city:"San Andrés",lat:12.5836,lon:-81.7112},
"LET":{name:"Alfredo Vásquez Cobo",city:"Leticia",lat:-4.1935,lon:-69.9432},
"BGA":{name:"Palonegro",city:"Bucaramanga",lat:7.1265,lon:-73.1848},
"PEI":{name:"Matecaña",city:"Pereira",lat:4.8127,lon:-75.7395},
"MZL":{name:"La Nubia",city:"Manizales",lat:5.0296,lon:-75.4647},
"AXM":{name:"El Edén",city:"Armenia",lat:4.4528,lon:-75.7664},
"NVA":{name:"Benito Salas",city:"Neiva",lat:2.9501,lon:-75.2940},
"VVC":{name:"Vanguardia",city:"Villavicencio",lat:4.1679,lon:-73.6138},
"PSO":{name:"Antonio Nariño",city:"Pasto",lat:1.3962,lon:-77.2915},
"CUC":{name:"Camilo Daza",city:"Cúcuta",lat:7.9276,lon:-72.5115},
"MTR":{name:"Los Garzones",city:"Montería",lat:8.8237,lon:-75.8258},
"IBE":{name:"Perales",city:"Ibagué",lat:4.4216,lon:-75.1333},
"RCH":{name:"Almirante Padilla",city:"Riohacha",lat:11.5262,lon:-72.9260},
"VUP":{name:"Alfonso López",city:"Valledupar",lat:10.4350,lon:-73.2495},
"APO":{name:"Antonio Roldán",city:"Apartadó",lat:7.8119,lon:-76.7164},
"AUC":{name:"Santiago Pérez",city:"Arauca",lat:7.0689,lon:-70.7369},
"BSC":{name:"José Celestino Mutis",city:"Bahía Solano",lat:6.2029,lon:-77.3947},
"BUN":{name:"Gerardo Tobar López",city:"Buenaventura",lat:3.8196,lon:-76.9898},
"CAQ":{name:"Juan H White",city:"Caucasia",lat:7.9684,lon:-75.1985},
"CZU":{name:"Las Brujas",city:"Corozal",lat:9.3327,lon:-75.2856},
"EJA":{name:"Yariguíes",city:"Barrancabermeja",lat:7.0243,lon:-73.8068},
"FLA":{name:"Gustavo Artunduaga",city:"Florencia",lat:1.5892,lon:-75.5644},
"GPI":{name:"Guapi",city:"Guapi",lat:2.5701,lon:-77.8986},
"IPI":{name:"San Luis",city:"Ipiales",lat:0.8619,lon:-77.6718},
"MQP":{name:"La Macarena",city:"La Macarena",lat:2.1792,lon:-73.7875},
"MVP":{name:"Fabio Alberto León Bentley",city:"Mitú",lat:1.2537,lon:-70.2339},
"NQU":{name:"Reyes Murillo",city:"Nuquí",lat:5.6964,lon:-77.2806},
"PCR":{name:"German Olano",city:"Puerto Carreño",lat:6.1847,lon:-67.4932},
"PDA":{name:"Obando",city:"Puerto Inírida",lat:3.8544,lon:-67.9062},
"PUU":{name:"Tres de Mayo",city:"Puerto Asís",lat:0.5052,lon:-76.5008},
"PVA":{name:"El Embrujo",city:"Providencia",lat:13.3569,lon:-81.3583},
"UIB":{name:"El Caraño",city:"Quibdó",lat:5.6908,lon:-76.6412},
"RVE":{name:"Los Colonizadores",city:"Saravena",lat:6.9519,lon:-71.8572},
"SJE":{name:"Jorge Enrique González",city:"San José del Guaviare",lat:2.5797,lon:-72.6394},
"SVI":{name:"Eduardo Falla",city:"San Vicente del Caguán",lat:2.1521,lon:-74.7663},
"TCO":{name:"La Florida",city:"Tumaco",lat:1.8144,lon:-78.7492},
"TME":{name:"Gabriel Vargas Santos",city:"Tame",lat:6.4511,lon:-71.7603},
"TLU":{name:"Golfo de Morrosquillo",city:"Tolú",lat:9.5094,lon:-75.5864},
"TRB":{name:"Gonzalo Mejía",city:"Turbo",lat:8.0745,lon:-76.7415},
"ULQ":{name:"Heriberto Gíl",city:"Tulúa",lat:4.0884,lon:-76.2351},
"YOP":{name:"El Alcaraván",city:"Yopal",lat:5.3191,lon:-72.3840},
"OCV":{name:"Aguas Claras",city:"Ocaña",lat:8.3151,lon:-73.3583},
"POP":{name:"Guillermo León Valencia",city:"Popayán",lat:2.4544,lon:-76.6093},
"SOX":{name:"Alberto Lleras Camargo",city:"Sogamoso",lat:5.6770,lon:-72.9700},
"ACR":{name:"Araracuara",city:"Araracuara",lat:-0.5833,lon:-72.4083},
"LQM":{name:"Caucayá",city:"Puerto Leguízamo",lat:-0.1823,lon:-74.7708},
"AYA":{name:"Ayapel",city:"Ayapel",lat:8.3000,lon:-75.1500},
"SSL":{name:"Santa Rosalía",city:"Santa Rosalía",lat:5.1300,lon:-70.8700},
"ACD":{name:"Alcides Fernández",city:"Acandí",lat:8.5114,lon:-77.3000},
"AFI":{name:"Amalfi",city:"Amalfi",lat:6.9167,lon:-75.0833},
"ARO":{name:"Arboletes",city:"Arboletes",lat:8.8500,lon:-76.4333},
"AYC":{name:"Ayacucho",city:"Ayacucho",lat:8.5000,lon:-76.0000},
"BAC":{name:"Barranca de Upía",city:"Barranca de Upía",lat:4.5700,lon:-72.9667},
"CJD":{name:"Candilejas",city:"Candilejas",lat:4.6667,lon:-74.0833},
"DOB":{name:"Dobidá",city:"Dobidá",lat:5.6800,lon:-76.6500},
"EYP":{name:"El Alcaraván",city:"Yopal",lat:5.3191,lon:-72.3840},
"GYM":{name:"Guaymaral",city:"Bogotá",lat:4.8120,lon:-74.0649},
"MGN":{name:"Baracoa",city:"Magangué",lat:9.2833,lon:-74.8500},
"OTU":{name:"Otu",city:"Remedios",lat:7.0104,lon:-74.7155},
"PPN":{name:"Guillermo León Valencia",city:"Popayán",lat:2.4544,lon:-76.6093},
"PTX":{name:"Pitalito",city:"Pitalito",lat:1.8578,lon:-76.0857},
"SQF":{name:"Hacienda Nápoles",city:"Puerto Triunfo",lat:5.9000,lon:-74.6500},
"TCD":{name:"Tarapacá",city:"Tarapacá",lat:-2.8850,lon:-69.7472},
"URI":{name:"Uribe",city:"Uribe",lat:3.2400,lon:-74.4000},
"WCA":{name:"Gaitán",city:"Puerto Gaitán",lat:4.3144,lon:-72.0816}

}

const aliases = {}

function normalizeText(text){

return text
.normalize("NFD")
.replace(/[\u0300-\u036f]/g,"")
.toLowerCase()
}

Object.entries(airports).forEach(([code,data])=>{

aliases[normalizeText(code)] = code
aliases[normalizeText(data.city)] = code
aliases[normalizeText(data.name)] = code

})

const datalist =
document.getElementById('airports')

Object.entries(airports).forEach(([code,data])=>{

datalist.innerHTML +=
`
<option value="${data.city}">
<option value="${code}">
<option value="${data.name}">
`
})

document.getElementById(
'totalCiudades'
).innerText =
Object.keys(airports).length

let map = L.map('map').setView(
[4.5709,-74.2973],
5
)

L.tileLayer(
'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
{
attribution:'© OpenStreetMap'
}
).addTo(map)

let markers = []
let routeLine

function limpiarMapa(){

markers.forEach(marker=>{

map.removeLayer(marker)

})

markers=[]

if(routeLine){

map.removeLayer(routeLine)

}
}

function consultarAeropuerto(){

const input =
normalizeText(
document.getElementById(
'airportId'
).value
)

const code =
aliases[input]

if(!code){

document.getElementById(
'resultado'
).innerHTML =
`
<p>
Aeropuerto no encontrado
</p>
`

return
}

const airport = airports[code]

limpiarMapa()

const marker =
L.marker([
airport.lat,
airport.lon
]).addTo(map)

markers.push(marker)

map.setView(
[
airport.lat,
airport.lon
],
10
)

document.getElementById(
'resultado'
).innerHTML =
`
<h3>
✈ ${airport.name}
</h3>

<p>
🌎 Ciudad:
${airport.city}
</p>

<p>
🛫 Código:
${code}
</p>
`
}

async function crearItinerario(){

const origenInput =
normalizeText(
document.getElementById(
'origen'
).value
)

const destinoInput =
normalizeText(
document.getElementById(
'destino'
).value
)

const fecha =
document.getElementById(
'fecha'
).value

const origenCode =
aliases[origenInput]

const destinoCode =
aliases[destinoInput]

if(!origenCode || !destinoCode){

alert(
'Aeropuerto inválido'
)

return
}

const origen =
airports[origenCode]

const destino =
airports[destinoCode]

await fetch(
'http://127.0.0.1:5001/itinerarios',
{
method:'POST',

headers:{
'Content-Type':'application/json'
},

body:JSON.stringify({

origen:origen.city,
destino:destino.city,
fecha

})
}
)

limpiarMapa()

const markerOrigen =
L.marker([
origen.lat,
origen.lon
]).addTo(map)

const markerDestino =
L.marker([
destino.lat,
destino.lon
]).addTo(map)

markers.push(markerOrigen)
markers.push(markerDestino)

routeLine =
L.polyline(
[
[origen.lat,origen.lon],
[destino.lat,destino.lon]
],
{
color:'#00e5ff',
weight:5
}
).addTo(map)

map.fitBounds(
routeLine.getBounds()
)

listarItinerarios()

alert(
'Ruta creada correctamente'
)
}

async function listarItinerarios(){

const response =
await fetch(
'http://127.0.0.1:5001/itinerarios'
)

const data =
await response.json()

document.getElementById(
'totalItinerarios'
).innerText =
data.length

let html = ''

data.forEach(item=>{

html +=
`
<li>

✈ ${item.origen}
→ ${item.destino}

(${item.fecha})

<button
onclick=
"eliminarItinerario(${item.id})"
>
Eliminar
</button>

</li>
`
})

document.getElementById(
'lista'
).innerHTML =
html
}

async function eliminarItinerario(id){

await fetch(
`http://127.0.0.1:5001/itinerarios/${id}`,
{
method:'DELETE'
}
)

listarItinerarios()
}

listarItinerarios()
