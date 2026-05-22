// ==========================================================================
// 1. BASE DE DATOS DE TU ENCICLOPEDIA - CONECTADA A TUS MEDIOS REALES
// ==========================================================================
const baseDatosAnimales = {
    anfibios: [
        {
            nombre: "Ajolote",
            subtitulo: "Su nombre proviene del náhuatl y significa 'monstruo de agua'.",
            imagen: "imagenes/ajolote.png",
            video: "",
            audio: "audios/ajolote.mp3",
            cientifico: "Ambystoma mexicanum",
            tipo: "Anfibio (salamandra)",
            dieta: "Carnívoro. Consume pequeños crustáceos, larvas, insectos y gusanos.",
            habitat: "Especie endémica de México, principalmente en los lagos de Xochimilco.",
            tamano: "15 a 30 centímetros de longitud",
            peso: "60 a 226 gramos",
            curioso: "Tienen una increíble capacidad para regenerar cualquier parte de su cuerpo que hayan perdido. Para los aztecas era la representación del dios Xólotl.",
            informacion: "Son animales totalmente acuáticos que viven toda su vida bajo el agua. Son fundamentales para la investigación científica debido a su capacidad regenerativa y son un emblema cultural de México."
        },
        {
            nombre: "Rana de ojos rojos",
            subtitulo: "Es famosa por sus enormes ojos rojos y su brillante cuerpo verde.",
            imagen: "imagenes/rana_de_ojos_rojos.jpg",
            video: "",
            audio: "audios/Rana_de_ojos_rojos.mp3",
            cientifico: "Agalychnis callidryas",
            tipo: "Anfibio",
            dieta: "Insectívora.",
            habitat: "Selvas tropicales de Centroamérica y México.",
            tamano: "Hembras 7.5 a 9 cm; Machos 5 a 6 cm",
            peso: "22.7 gramos",
            curioso: "Tienen tres párpados en cada ojo, como gafas de buceo, para protegerse al nadar.",
            informacion: "Es un anfibio nocturno e inofensivo. Utiliza sus brillantes colores como camuflaje cuando duerme, ocultándose bajo el verde de las hojas durante el día."
        },
        {
            nombre: "Salamandra Gigante de China",
            subtitulo: "Uno de los tres anfibios más grandes del mundo y un fósil viviente.",
            imagen: "imagenes/Salamandra_gigante_China.png",
            video: "",
            audio: "audios/salamandra.mp3",
            cientifico: "Andrias davidianus",
            tipo: "Anfibio",
            dieta: "Carnívora; peces, ranas y crustáceos.",
            habitat: "Ríos y arroyos en zonas montañosas de China.",
            tamano: "Alcanza hasta 1.8 metros de longitud",
            peso: "Llega a pesar 50 kg",
            curioso: "Detecta presas mediante vibraciones en el agua y usa su boca para generar una corriente que arrastra a la presa hacia su garganta.",
            informacion: "Es un sobreviviente de una línea evolutiva de hace 170 millones de años. Es una especie solitaria que prefiere esconderse bajo rocas durante el día y cazar durante la noche."
        },
        {
            nombre: "Rana dorada de Panamá",
            subtitulo: "Aunque le llaman 'rana', técnicamente es un sapo de veneno potente.",
            imagen: "imagenes/Rana_dorada_Panamá.png",
            video: "",
            audio: "audios/Rana_dorada_panama.mp3",
            cientifico: "Atelopus zeteki",
            tipo: "Anfibio",
            dieta: "Insectívora; hormigas, escarabajos y moscas.",
            habitat: "Bosques tropicales húmedos (Extinta en hábitat natural).",
            tamano: "Machos 3.5 a 5.5 cm; Hembras 4.5 a 6.3 cm",
            peso: "3 a 15 gramos",
            curioso: "Utilizan un lenguaje de señas para comunicarse. Tienen su propio día nacional en Panamá el 14 de agosto.",
            informacion: "Su color amarillo brillante o dorado funciona como una señal de advertencia de su potente veneno cutáneo para los depredadores. Se comunican mediante señas en arroyos ruidosos."
        },
        {
            nombre: "Cecilia",
            subtitulo: "Un anfibio excavador que parece una gran serpiente sin escamas.",
            imagen: "imagenes/cecilia.png",
            video: "",
            audio: "audios/cecilia.mp3",
            cientifico: "Orden Gymnophiona",
            tipo: "Anfibio ápodo (sin patas)",
            dieta: "Carnívoras / Insectívoras.",
            habitat: "Suelo húmedo, hojarasca y zonas pantanosas tropicales.",
            tamano: "Desde 10 cm hasta más de 1.5 metros",
            peso: "Depende de la especie",
            curioso: "Tienen ojos cubiertos por la piel, por lo que casi no ven, pero usan tentáculos en su rostro para detectar comida.",
            informacion: "Son excavadores muy fuertes que ayudan a mantener la tierra sana. A pesar de su apariencia, no tienen relación con los reptiles; su piel es lisa y carece de escamas."
        },
        {
            nombre: "Rana dardo venenosa",
            subtitulo: "Pequeños y llamativos anfibios conocidos por su alta toxicidad.",
            imagen: "imagenes/rana_dardo_venenosa.jpg",
            video: "",
            audio: "audios/Rana_dardo_venenosa.mp3",
            cientifico: "Phyllobates terribilis",
            tipo: "Anfibio",
            dieta: "Carnívoro (hormigas y escarabajos de la selva).",
            habitat: "Selvas tropicales de la costa del Pacífico colombiano.",
            tamano: "Aproximadamente 5 a 5.5 cm de longitud",
            peso: "28 gramos",
            curioso: "Obtienen su veneno al comer ciertos insectos en la selva; los pueblos indígenas usaban su toxina para cazar.",
            informacion: "Sus colores brillantes advierten su alta toxicidad. Poseen un mecanismo biológico especial que les impide envenenarse con sus propias toxinas acumuladas."
        }
    ],
    reptiles: [
        {
            nombre: "Cocodrilo",
            subtitulo: "Reptiles antiguos que han sobrevivido desde la era de los dinosaurios.",
            imagen: "imagenes/cocodrilo.png",
            video: "",
            audio: "audios/Cocodrilo.mp3",
            cientifico: "Crocodylus",
            tipo: "Reptil",
            dieta: "Carnívoro; peces, aves y mamíferos.",
            habitat: "Ríos, lagos y pantanos en zonas cálidas.",
            tamano: "Puede medir de 2 a 7 metros",
            peso: "Hasta más de 1,000 kg",
            curioso: "Su piel rugosa y escamosa le sirve como camuflaje y armadura. Son pacientes y rápidos al atacar.",
            informacion: "Requieren del sol para obtener energía al ser de sangre fría. Son maestros en la emboscada acuática y habitan zonas cálidas en diversos continentes."
        },
        {
            nombre: "Caimanes y Aligátores",
            subtitulo: "Parientes cercanos de los cocodrilos adaptados a entornos dulceacuícolas.",
            imagen: "imagenes/caiman.png",
            video: "",
            audio: "audios/Alligator.mp3",
            cientifico: "Alligator / Caiman",
            tipo: "Reptil",
            dieta: "Carnívoro.",
            habitat: "Ríos, lagos y pantanos de América y Asia.",
            tamano: "De 2 a 5 metros",
            peso: "Variable según la especie",
            curioso: "El aligátor tiene hocico en forma de 'U' y esconde sus dientes al cerrar la boca.",
            informacion: "Ambos son grandes nadadores. El caimán posee ojos en la parte superior para vigilar sin salir del agua, mientras que el aligátor usa su poderosa cola para desplazarse velozmente."
        },
        {
            nombre: "Tortuga",
            subtitulo: "Animales longevos caracterizados por llevar su casa en la espalda.",
            imagen: "imagenes/tortuga.png",
            video: "videos/tortuga_caminando.mp4",
            audio: "audios/tortuga.mp3",
            cientifico: "Testudines",
            tipo: "Reptil",
            dieta: "Herbívora, carnívora u omnívora.",
            habitat: "Tierra firme, lagos de agua dulce y grandes océanos.",
            tamano: "Desde pocos centímetros hasta más de 1 metro",
            peso: "Desde pocos gramos hasta cientos de kilos",
            curioso: "La tortuga más longeva, Jonathan, tiene 194 años.",
            informacion: "Dependiendo de su especie, se adaptan a la tierra, al agua dulce o al océano. Su caparazón fusionado es una estructura única de protección vital."
        },
        {
            nombre: "Lagartos y Lagartijas",
            subtitulo: "Reptiles ágiles, veloces y expertos trepadores.",
            imagen: "imagenes/lagartija.png",
            video: "",
            audio: "audios/lagartija.mp3",
            cientifico: "Lacertilia",
            tipo: "Reptil",
            dieta: "Insectívora / Carnívora.",
            habitat: "Jardines, casas, bosques, desiertos y selvas.",
            tamano: "Desde pocos centímetros hasta más de 3 metros",
            peso: "Muy variable",
            curioso: "Muchos pueden desprender y regenerar su cola para escapar de depredadores.",
            informacion: "Tienen un cuerpo alargado, cubierto de escamas flexibles. Son excelentes trepadores y corredores que utilizan su larga cola para el equilibrio."
        },
        {
            nombre: "Camaleón",
            subtitulo: "Artistas del camuflaje y la observación independiente.",
            imagen: "imagenes/camaleon.jpg",
            video: "",
            audio: "audios/Camaleon.mp3",
            cientifico: "Chamaeleonidae",
            tipo: "Reptil",
            dieta: "Carnívoro (principalmente insectos).",
            habitat: "Selvas y bosques cálidos.",
            tamano: "De pocos centímetros hasta más de 50 cm",
            peso: "Variable",
            curioso: "Su lengua mide el doble de su cuerpo y se lanza a una velocidad impresionante. Sus ojos se mueven de forma independiente.",
            informacion: "Son reptiles especializados en mezclarse con su entorno. Poseen patas prensiles para sujetarse a las ramas y una cola enrollable muy funcional."
        },
        {
            nombre: "Serpiente",
            subtitulo: "Sorprendentes reptiles de cuerpo flexible que se desplazan sin patas.",
            imagen: "imagenes/Serpiente.png",
            video: "",
            audio: "audios/serpiente.mp3",
            cientifico: "Serpentes",
            tipo: "Reptil",
            dieta: "Carnívora estricta.",
            habitat: "Selvas, desiertos, bosques y ambientes acuáticos.",
            tamano: "Desde pocos centímetros hasta más de 7 metros",
            peso: "Variable",
            curioso: "Poseen una articulación móvil en el cráneo que les permite ingerir presas más grandes que su cabeza.",
            informacion: "Expertas en el sigilo, se deslizan con gran agilidad y mudan su piel periódicamente. Su cuerpo flexible y cubierto de escamas les permite habitar casi cualquier ecosistema."
        }
    ],
    peces: [
        {
            nombre: "Tiburón",
            subtitulo: "Elegantes depredadores cartilaginosos de los océanos.",
            imagen: "imagenes/tiburon.png",
            video: "",
            audio: "audios/Tiburon.mp3",
            cientifico: "Selachimorpha",
            tipo: "Pez cartilaginoso",
            dieta: "Carnívoro.",
            habitat: "Mares y océanos de todo el mundo.",
            tamano: "De 1 a más de 12 metros",
            peso: "Hasta varias toneladas",
            curioso: "Si pierden un diente, les nace otro nuevo en filas de repuesto. Tienen un olfato muy agudo.",
            informacion: "Son depredadores eficaces que recorren grandes distancias sin detenerse. Su esqueleto cartilaginoso y potente cola les otorgan gran velocidad y agilidad."
        },
        {
            nombre: "Pez Payaso",
            subtitulo: "Alegre habitante de los arrecifes que vive seguro entre tentáculos.",
            imagen: "imagenes/pez_payaso.png",
            video: "",
            audio: "audios/pez_payaso.mp3",
            cientifico: "Amphiprioninae",
            tipo: "Pez óseo",
            dieta: "Omnívoro.",
            habitat: "Arrecifes tropicales dentro de anémonas.",
            tamano: "10 a 15 centímetros",
            peso: "250 gramos",
            curioso: "Tienen una mucosa protectora que los hace inmunes al veneno de las anémonas.",
            informacion: "Son peces sociales que encuentran refugio y protección entre los tentáculos de las anémonas, donde otros peces no pueden entrar."
        },
        {
            nombre: "Caballito de Mar",
            subtitulo: "Un pez extraño que parece sacado de un cuento de hadas.",
            imagen: "imagenes/caballito_mar.png",
            video: "videos/caballo_de_mar_nadando.mp4",
            audio: "audios/caballito_mar.mp3",
            cientifico: "Hippocampus",
            tipo: "Pez óseo",
            dieta: "Pequeños crustáceos y plancton.",
            habitat: "Costas, arrecifes y praderas de algas.",
            tamano: "1.5 a 35 centímetros",
            peso: "Pocos gramos",
            curioso: "El macho cuida los huevos en una bolsa incubadora. Suelen formar parejas monógamas de por vida.",
            informacion: "Nadan en posición vertical y usan su cola prensil para anclarse a las plantas marinas y resistir las corrientes oceánicas."
        },
        {
            nombre: "Pez Globo",
            subtitulo: "Un pez que esconde una defensa inflable asombrosa.",
            imagen: "imagenes/pez_globo.png",
            video: "",
            audio: "audios/pez_globo.mp3",
            cientifico: "Tetraodontidae",
            tipo: "Pez óseo",
            dieta: "Moluscos y pequeños animales.",
            habitat: "Mares cálidos y arrecifes de coral.",
            tamano: "De 10 a 60 centímetros",
            peso: "Variable",
            curioso: "Cuando se asusta, se infla como una pelota con espinas. Los machos hacen dibujos circulares en la arena.",
            informacion: "Su estrategia de defensa consiste en inflarse rápidamente con agua o aire para intimidar depredadores, regresando a su tamaño normal cuando el peligro pasa."
        },
        {
            nombre: "Mantaraya",
            subtitulo: "Criaturas planas que parecen alfombras voladoras oceánicas.",
            imagen: "imagenes/mantaraya.png",
            video: "",
            audio: "audios/mantarraya.mp3",
            cientifico: "Batoidea",
            tipo: "Pez cartilaginoso",
            dieta: "Pequeños animales marinos y plancton.",
            habitat: "Mares y océanos templados.",
            tamano: "Envergaduras de hasta 7 metros",
            peso: "Hasta 1,300 kg",
            curioso: "Sus ojos están en la parte superior para vigilar mientras descansan ocultas bajo la arena.",
            informacion: "Se deslizan elegantemente moviendo sus aletas pectorales. Son expertas en camuflarse en el fondo del mar y son filtradoras de alimento."
        },
        {
            nombre: "Anguila Eléctrica",
            subtitulo: "Un pez misterioso de agua dulce capaz de emitir electricidad.",
            imagen: "imagenes/anguila_electrica.png",
            video: "",
            audio: "audios/anguila_electrica.mp3",
            cientifico: "Electrophorus",
            tipo: "Pez (no es una serpiente)",
            dieta: "Carnívoro.",
            habitat: "Ríos de Sudamérica (Amazonas y Orinoco).",
            tamano: "Hasta 2.5 metros de longitud",
            peso: "Alrededor de 20 kg",
            curioso: "Pueden saltar fuera del agua para dar descargas más fuertes.",
            informacion: "Es un pez fascinante que genera descargas eléctricas para cazar o defenderse. Aunque parece una serpiente, respira mediante branquias como los demás peces."
        },
        {
            nombre: "Pez Betta",
            subtitulo: "Admirado por sus intensos colores y aletas de seda.",
            imagen: "imagenes/pez_betta.png",
            video: "",
            audio: "audios/pez betta.mp3",
            cientifico: "Betta splendens",
            tipo: "Pez óseo",
            dieta: "Omnívoro.",
            habitat: "Aguas tranquilas, estanques y arrozales de Asia.",
            tamano: "6 a 7 centímetros",
            peso: "Pocos gramos",
            curioso: "Tienen un órgano llamado 'laberinto' que les permite respirar aire de la superficie.",
            informacion: "Son territoriales y solitarios por naturaleza. Debido a su órgano laberinto, pueden sobrevivir en aguas con muy bajo contenido de oxígeno."
        }
    ],
    aves: [
        {
            nombre: "Águila Real",
            subtitulo: "Ave rapaz, majestuosa y veloz del cielo.",
            imagen: "imagenes/aguila_real.png",
            video: "",
            audio: "audios/aguila.mp3",
            cientifico: "Aquila chrysaetos",
            tipo: "Ave rapaz",
            dieta: "Carnívora (conejos, reptiles y otras aves).",
            habitat: "Montañas, bosques y zonas abiertas.",
            tamano: "Envergadura de hasta 2.3 metros",
            peso: "3 a 6.5 kg",
            curioso: "Su vista es cuatro veces más potente que la humana. Puede ver presas a distancias increíbles.",
            informacion: "Es un cazador supremo que utiliza garras poderosas y una vista aguda. Anidan en lugares elevados como acantilados y planean durante horas buscando alimento."
        },
        {
            nombre: "Pingüino",
            subtitulo: "Ave marina no voladora adaptada al frío extremo.",
            imagen: "imagenes/Pinguino.png",
            video: "videos/pinguini_caminando.mp4",
            audio: "audios/Pinguino.mp3",
            cientifico: "Spheniscidae",
            tipo: "Ave marina",
            dieta: "Peces y crustáceos marinos.",
            habitat: "Regiones frías del hemisferio sur.",
            tamano: "De 40 cm hasta 1.1 metros",
            peso: "Hasta 35 kg",
            curioso: "Los pingüinos emperador se agrupan para conservar el calor en temperaturas bajo cero.",
            informacion: "Aunque son torpes caminando sobre el hielo, son nadadores expertos. Sus alas funcionan como aletas hidrodinámicas que les permiten gran velocidad bajo el agua."
        },
        {
            nombre: "Colibrí",
            subtitulo: "Joya alada de tamaño reducido con energía inagotable.",
            imagen: "imagenes/colibri.jpg",
            video: "",
            audio: "audios/Colibri.mp3",
            cientifico: "Trochilidae",
            tipo: "Ave",
            dieta: "Néctar de flores e insectos.",
            habitat: "Bosques, selvas y jardines de América.",
            tamano: "5 a 15 centímetros",
            peso: "2 a 20 gramos",
            curioso: "Es de las pocas aves que vuela hacia atrás; su corazón late más de mil veces por minuto.",
            informacion: "Se alimentan de néctar mientras flotan en el aire batiendo sus alas a gran velocidad. Su metabolismo es extremadamente rápido para mantener su energía."
        },
        {
            nombre: "Tucán",
            subtitulo: "Ave icónica de selvas tropicales por su espectacular pico.",
            imagen: "imagenes/Tucán.png",
            video: "",
            audio: "audios/Tucan.mp3",
            cientifico: "Ramphastidae",
            tipo: "Ave tropical",
            dieta: "Frutas, semillas e insectos.",
            habitat: "Selvas tropicales e interiores boscosos.",
            tamano: "30 a 60 centímetros",
            peso: "130 a 680 gramos",
            curioso: "Su pico es ligero y esponjoso internamente. Al dormir, lo esconde bajo su cuerpo como almohada.",
            informacion: "Pasan mucho tiempo saltando entre ramas de árboles frutales. Su gran pico le ayuda a alcanzar frutos lejanos y es un elemento clave para su identidad."
        },
        {
            nombre: "Búho",
            subtitulo: "Misteriosa ave rapaz nocturna con un oído impecable.",
            imagen: "imagenes/Buho.png",
            video: "",
            audio: "audios/buho.mp3",
            cientifico: "Strigiformes",
            tipo: "Ave nocturna",
            dieta: "Carnívora (pequeños mamíferos, insectos).",
            habitat: "Bosques y zonas arboladas.",
            tamano: "Variable",
            peso: "Variable",
            curioso: "Puede girar su cabeza hasta 270 grados. Sus alas tienen plumas que le permiten volar sin hacer ruido.",
            informacion: "Cazan de noche usando su vista adaptada a la oscuridad y su excelente oído para localizar presas. Son depredadores silenciosos que pasan desapercibidos."
        },
        {
            nombre: "Flamenco",
            subtitulo: "Esbeltas aves acuáticas con plumaje rosa característico.",
            imagen: "imagenes/flamenco.jpg",
            video: "",
            audio: "audios/Flamenco.mp3",
            cientifico: "Phoenicopteridae",
            tipo: "Ave acuática",
            dieta: "Algas y pequeños crustáceos.",
            habitat: "Lagos y lagunas de poca profundidad.",
            tamano: "1 a 1.5 metros",
            peso: "2 a 4 kg",
            curioso: "Su color rosa proviene de los pigmentos de los crustáceos que come. Pueden dormir parados en una sola pata.",
            informacion: "Viven en grandes grupos llamados colonias. Filtran su comida del agua usando su pico especializado mientras caminan en lagos poco profundos."
        },
        {
            nombre: "Pavo Real",
            subtitulo: "Ave conocida por el majestuoso abanico del macho.",
            imagen: "imagenes/pavorreal.jpg",
            video: "",
            audio: "audios/pavorreal.mp3",
            cientifico: "Pavo cristatus",
            tipo: "Ave",
            dieta: "Semillas, insectos y plantas.",
            habitat: "Bosques y zonas abiertas.",
            tamano: "Hasta 2.2 metros (incluyendo la cola)",
            peso: "4 a 6 kg",
            curioso: "Solo los machos tienen las plumas largas con 'ojos' de colores; las hembras son más discretas.",
            informacion: "Aunque pueden volar, prefieren caminar por el suelo buscando alimento. El gran despliegue de su abanico de plumas es una exhibición para atraer parejas."
        }
    ]
};

// Matriz original de tu libro escolar (Página 74) - Con "N" y "G" separadas correctamente
const matrizSopaAves = [
    ["B","L","K","F","L","A","M","E","N","C","O","E","X","Y"],
    ["W","N","K","P","P","V","B","Ú","H","O","F","Á","Z","W"],
    ["G","E","P","A","V","O","R","E","A","L","H","G","Q","M"],
    ["V","K","F","D","F","B","E","E","D","I","W","U","P","L"],
    ["U","L","U","S","D","J","W","D","G","B","O","I","K","E"],
    ["N","R","N","K","E","T","O","W","F","R","M","L","T","N"],
    ["P","F","S","P","L","U","M","A","S","Í","Y","A","B","D"],
    ["B","B","U","O","P","C","S","W","D","Y","S","L","F","N"],
    ["F","N","G","E","P","Á","G","S","E","L","V","A","T","N"],
    ["T","N","I","P","I","N","G","Ü","I","N","O","S","V","V"], 
    ["V","V","B","D","C","F","P","W","K","I","F","T","H","U"],
    ["H","U","E","V","O","L","A","R","U","O","C","D","F","B"]
];

// ¡CORREGIDO! Lista final de palabras visibles a buscar en el menú derecho (Sin HUEVO, NIDO ni PICO)
const palabrasSopaAves = ["ÁGUILA", "ALAS", "BÚHO", "COLIBRÍ", "FLAMENCO", "PAVOREAL", "PINGÜINO", "PLUMAS", "SELVA", "TUCÁN", "VOLAR"];

// Efectos sonoros asignados al juego
const audiosPopJuego = ["audios/pop_1.mp3", "audios/pop_2.mp3", "audios/pop_3.mp3"];

// ==========================================================================
// 2. CONFIGURACIÓN DE VARIABLES GLOBALES
// ==========================================================================
let categoriaActual = 'anfibios';
let listaFiltrada = [];
let indiceActual = 0;

// Elemento auxiliar para reproducir efectos aleatorios sin interrumpir la pista principal
const canalEfectosSfx = new Audio();

// ==========================================================================
// 3. FUNCIONES SECUNDARIAS
// ==========================================================================
function actualizarMenuDerecho() {
    const listaEspecies = document.getElementById('lista-especies');
    listaEspecies.innerHTML = '';

    listaFiltrada.forEach((animal, index) => {
        const boton = document.createElement('button');
        boton.className = 'btn-especie';
        boton.innerHTML = `🐾 ${animal.nombre}`;
        boton.onclick = () => {
            indiceActual = index;
            cargarAnimal(indiceActual);
        };
        listaEspecies.appendChild(boton);
    });
}

function cargarAnimal(index) {
    const animal = listaFiltrada[index];
    if (!animal) return;

    document.getElementById('animal-titulo').innerText = animal.nombre;
    document.getElementById('animal-sub').innerText = animal.subtitulo;

    document.getElementById('animal-imagen').src = animal.imagen;

    const videoElemento = document.getElementById('animal-video');
    const imagenElemento = document.getElementById('animal-imagen');

    if (animal.video !== "") {
        videoElemento.src = animal.video;
        videoElemento.style.display = "block";
        imagenElemento.style.display = "none";
        videoElemento.load();
    } else {
        videoElemento.src = "";
        videoElemento.style.display = "none";
        imagenElemento.style.display = "block";
    }

    const audioElemento = document.getElementById('animal-audio');

    if (animal.audio !== "") {
        audioElemento.src = animal.audio;
        audioElemento.load();
        document.querySelector('.btn-audio').style.visibility = "visible";
    } else {
        audioElemento.src = "";
        document.querySelector('.btn-audio').style.visibility = "hidden";
    }

    document.getElementById('ft-comun').innerText = animal.nombre;
    document.getElementById('ft-cientifico').innerText = animal.cientifico;
    document.getElementById('ft-tipo').innerText = animal.tipo;
    document.getElementById('ft-dieta').innerText = animal.dieta;
    document.getElementById('ft-habitat').innerText = animal.habitat;
    document.getElementById('ft-tamano').innerText = animal.tamano;
    document.getElementById('ft-peso').innerText = animal.peso;

    document.getElementById('animal-curioso').innerText = animal.curioso;

    document.getElementById('animal-informacion').innerText =
        animal.informacion || "Información en proceso.";
}


// ==========================================================================
// 4. FUNCIONES PRINCIPALES Y NAVEGACIÓN
// ==========================================================================
function mostrarCategoria(categoria) {
    // Estas líneas ocultan el inicio y juegos, y muestran animales
    document.getElementById('pantalla-inicio').style.display = "none";
    document.getElementById('contenedor-animales-dinamico').style.display = "block";
     document.getElementById('contenido-animal').style.display = "block";
     document.getElementById('contenedor-relacion').style.display = "none";
    document.getElementById('contenedor-juegos-dinamico').style.display = "none";
    document.getElementById('contenedor-memorama').style.display = "none";
    document.getElementById('contenedor-relacion').style.display = "none";

    categoriaActual = categoria;
    
    const botones = document.querySelectorAll('.btn-categoria');
    botones.forEach(btn => btn.classList.remove('activo'));
    
    if (window.event && window.event.currentTarget) {
        window.event.currentTarget.classList.add('activo');
    } else {
        botones.forEach(btn => {
            const textoBoton = btn.innerText.toLowerCase();
            if (textoBoton.includes(categoria.toLowerCase())) {
                btn.classList.add('activo');
            }
        });
    }

    listaFiltrada = [...baseDatosAnimales[categoriaActual]];
    actualizarMenuDerecho();

    if (listaFiltrada.length > 0) {
        indiceActual = 0;
        cargarAnimal(indiceActual);
    }
} // <--- ¡Asegúrate de que esta llave cierre la función!

function abrirZonaJuegos() {
    // Estas líneas ocultan el inicio y animales, y muestran el juego
    document.getElementById('pantalla-inicio').style.display = "none";
    document.getElementById('contenedor-animales-dinamico').style.display = "none";
    document.getElementById('contenedor-juegos-dinamico').style.display = "block";
    document.getElementById('contenedor-memorama').style.display = "none";
    document.querySelectorAll('.btn-categoria').forEach(btn => btn.classList.remove('activo'));
    if(window.event && window.event.currentTarget) {
        window.event.currentTarget.classList.add('activo');
    }

    document.getElementById('lista-especies').innerHTML = '<h3>ZONA DE RECREO</h3><p style="text-align:center; font-weight:bold; color:#e65100; padding:10px;">¡Diviértete aprendiendo!</p>';

    const tablero = document.getElementById('tablero-sopa');
    const listaPalabrasUl = document.getElementById('lista-palabras-juego');
    
    tablero.innerHTML = '';
    listaPalabrasUl.innerHTML = palabrasSopaAves.map(palabra => `<li>🔍 ${palabra}</li>`).join('');
    
    matrizSopaAves.forEach((fila) => {
        fila.forEach((letra) => {
            const celda = document.createElement('div');
            celda.className = 'celda-letra';
            celda.innerText = letra;
            celda.onclick = () => {
                celda.classList.toggle('seleccionada');
                reproducirEfectPopAleatorio();
            };
            tablero.appendChild(celda);
        });
    });
} // <--- ¡Asegúrate de que esta llave cierre la función!


function reproducirSonido() {
    const audio = document.getElementById('animal-audio');
    if (audio.src !== "") {
        audio.currentTime = 0;
        audio.play().catch(e => console.log("Audio en espera."));
    }
}

function reproducirEfectPopAleatorio() {
    const indiceAleatorio = Math.floor(Math.random() * audiosPopJuego.length);
    canalEfectosSfx.src = audiosPopJuego[indiceAleatorio];
    canalEfectosSfx.currentTime = 0;
    canalEfectosSfx.play().catch(e => console.log("SFX Pop listo."));
}

function irAlAnimalAnterior() {
    if (listaFiltrada.length > 0) {
        indiceActual = (indiceActual - 1 + listaFiltrada.length) % listaFiltrada.length;
        cargarAnimal(indiceActual);
    }
}

function volverAlInicio() {
    // ---> PEGA ESTO AQUÍ:
    document.getElementById('contenedor-animales-dinamico').style.display = "none";
    document.getElementById('contenedor-juegos-dinamico').style.display = "none";
    document.getElementById('pantalla-inicio').style.display = "block";

    document.getElementById('buscador').value = '';
}
    
    document.getElementById('buscador').value = '';


function filtrarAnimales() {
    const textoBuscar = document.getElementById('buscador').value.toLowerCase();
    
    listaFiltrada = baseDatosAnimales[categoriaActual].filter(animal => 
        animal.nombre.toLowerCase().includes(textoBuscar) || 
        animal.cientifico.toLowerCase().includes(textoBuscar)
    );

    actualizarMenuDerecho();

    if (listaFiltrada.length > 0) {
        indiceActual = 0;
        cargarAnimal(indiceActual);
    } else {
        document.getElementById('animal-titulo').innerText = "No encontrado";
        document.getElementById('animal-sub').innerText = "Intenta buscando otra especie de este grupo.";
    }
}

window.onload = () => {
    // 1. Ocultar todos los contenedores de juegos o animales
    document.getElementById('contenedor-animales-dinamico').style.display = "none";
    document.getElementById('contenedor-juegos-dinamico').style.display = "none";
    document.getElementById('contenedor-memorama').style.display = "none"; // <--- ESTO ES LO QUE LO MANTIENE OCULTO
    
    // 2. Mostrar exclusivamente la pantalla de inicio
    document.getElementById('pantalla-inicio').style.display = "block";
    
    // 3. Limpiar el buscador por si acaso
    document.getElementById('buscador').value = '';
};
function abrirMemorama() {
    // Ocultar TODO
    document.getElementById('pantalla-inicio').style.display = "none";
    document.getElementById('contenedor-animales-dinamico').style.display = "none";
    document.getElementById('contenedor-juegos-dinamico').style.display = "none";
    
    // MOSTRAR EL MEMORAMA
    document.getElementById('contenedor-memorama').style.display = "block";
    
    // IMPORTANTE: Limpiar el tablero cada vez que entras
    generarCartas(); 
}
    
    // Cambiar texto lateral
    document.getElementById('lista-especies').innerHTML = '<h3>ZONA DE RECREO</h3><p style="text-align:center; font-weight:bold; color:#007acc; padding:10px;">¡Encuentra las parejas!</p>';

    
// 2. Mostrar la pantalla del Memorama
    document.getElementById('contenedor-memorama').style.display = "block";

    // 3. Quitar clase activo de otros botones
    document.querySelectorAll('.btn-categoria').forEach(btn => btn.classList.remove('activo'));
    
    // 4. Cambiar el contenido del menú lateral derecho para el juego
    document.getElementById('lista-especies').innerHTML = '<h3>ZONA DE RECREO</h3><p style="text-align:center; font-weight:bold; color:#e65100; padding:10px;">¡Encuentra las parejas!</p>';


function volverAlInicio() {
    document.getElementById('contenedor-animales-dinamico').style.display = "none";
    document.getElementById('contenedor-juegos-dinamico').style.display = "none";
    document.getElementById('contenedor-memorama').style.display = "none"; // AGREGA ESTO
    document.getElementById('pantalla-inicio').style.display = "block";
    document.getElementById('buscador').value = '';
}

// =====================================================
// MEMORAMA
// =====================================================

const imagenesMemorama = [
    "imagenes/aguila_real.png", "imagenes/aguila_real.png",
    "imagenes/caiman.png", "imagenes/caiman.png",
    "imagenes/pez_betta.png", "imagenes/pez_betta.png",
    "imagenes/ajolote.png", "imagenes/ajolote.png"
];

let primeraCarta = null;
let bloqueo = false;

function generarCartas() {
    const tablero = document.getElementById("tablero-memorama");
    tablero.innerHTML = "";
    const cartasMezcladas = [...imagenesMemorama].sort(() => Math.random() - 0.5);

    cartasMezcladas.forEach((ruta) => {
        const carta = document.createElement("div");
        carta.className = "carta";
        carta.dataset.valor = ruta;
        
        // Ponemos el signo de interrogación como texto dentro de la carta
        carta.innerHTML = "?"; 
        
        carta.onclick = () => {
            if (bloqueo || carta.classList.contains("volteada")) return;
            
            // Reemplazamos todo el contenido por la etiqueta de imagen
            carta.innerHTML = `<img src="${ruta}" style="width:100%; height:100%; object-fit:cover; border-radius:16px;">`;
            carta.classList.add("volteada");
            
            if (!primeraCarta) {
                primeraCarta = carta;
            } else {
                verificarPareja(primeraCarta, carta);
            }
        };
        tablero.appendChild(carta);
    });
}

function voltearCarta(carta, emoji) {
    if (bloqueo) return;
    if (carta.classList.contains("volteada")) return;

    carta.innerHTML = emoji;
    carta.classList.add("volteada");

    if (!primeraCarta) {
        primeraCarta = carta;
        return;
    }

    if (primeraCarta.dataset.valor === carta.dataset.valor) {
        primeraCarta = null;
    } else {
        bloqueo = true;
        setTimeout(() => {
            primeraCarta.innerHTML = "❓";
            carta.innerHTML = "❓";
            primeraCarta.classList.remove("volteada");
            carta.classList.remove("volteada");
            primeraCarta = null;
            bloqueo = false;
        }, 1000);
    }
}
function verificarPareja(c1, c2) {
    bloqueo = true; // Bloquea clics mientras se compara
    
    // Comparamos el "valor" (la ruta de la imagen) de ambas cartas
    if (c1.dataset.valor === c2.dataset.valor) {
        // --- SON PAREJA ---
        primeraCarta = null;
        bloqueo = false;
    } else {
        // --- NO SON PAREJA ---
        setTimeout(() => {
            // Regresamos a "?"
            c1.innerHTML = "?";
            c2.innerHTML = "?";
            
            // Permitimos que se vuelvan a voltear
            c1.classList.remove("volteada");
            c2.classList.remove("volteada");
            
            primeraCarta = null;
            bloqueo = false;
        }, 1000); // 1 segundo de espera
    }
}
const datosJuego = [
    { id: 1, animal: "Águila Real", caracteristica: "Tiene una vista muy poderosa." },
    { id: 2, animal: "Pingüino", caracteristica: "Vive en lugares fríos y nada muy bien." },
    { id: 3, animal: "Colibrí", caracteristica: "Puede volar hacia atrás y tomar néctar." },
    { id: 4, animal: "Tucán", caracteristica: "Tiene un pico muy grande y colorido." }
    // Puedes agregar más aquí siguiendo el mismo formato
];

function mezclarArray(array) {
    return [...array].sort(() => Math.random() - 0.5);
}

function iniciarJuegoRelacion() {
    console.log("Activando juego...");

    // Ocultar otras pantallas
    document.getElementById('pantalla-inicio').style.display = "none";
    document.getElementById('contenedor-juegos-dinamico').style.display = "none";
    document.getElementById('contenedor-memorama').style.display = "none";

    // Mantener visible el padre
    document.getElementById('contenedor-animales-dinamico').style.display = "block";

    // Ocultar ficha del animal
    document.getElementById('contenido-animal').style.display = "none";
    console.log(document.getElementById('contenido-animal'));
    console.log(document.getElementById('contenedor-relacion'));
    console.log(document.getElementById('columna-animales'));
    console.log(document.getElementById('columna-caracteristicas'));
    // Mostrar juego
    document.getElementById('contenedor-relacion').style.display = "block";

    // Panel derecho
    document.getElementById('lista-especies').innerHTML = `
        <h3>ZONA DE RECREO</h3>
        <p style="text-align:center; font-weight:bold; color:#e65100; padding:10px;">
            ¡Une el animal con su descripción!
        </p>
    `;

    // Cargar columnas
    const colAnimales = document.getElementById('columna-animales');
    const colCaract = document.getElementById('columna-caracteristicas');

    colAnimales.innerHTML = '';
    colCaract.innerHTML = '';

// Mezclar animales y características por separado
const animalesMezclados = mezclarArray(datosJuego);
const caracteristicasMezcladas = mezclarArray(datosJuego);

// Crear animales
animalesMezclados.forEach(item => {

    const btn = document.createElement('button');
    btn.className = 'btn-juego-relacion';
    btn.innerText = item.animal;
    btn.onclick = () => seleccionarAnimal(btn, item.id);

    colAnimales.appendChild(btn);
});

// Crear características
caracteristicasMezcladas.forEach(item => {

    const div = document.createElement('div');
    div.className = 'caja-caracteristica';
    div.innerText = item.caracteristica;
    div.onclick = () => seleccionarCaracteristica(div, item.id);

    colCaract.appendChild(div);
});
}

let animalSeleccionado = null;
let idAnimalSeleccionado = null;

function seleccionarAnimal(btn, id) {

    // Quitar selección previa
    document.querySelectorAll('.btn-juego-relacion')
        .forEach(b => b.classList.remove('seleccionado'));

    // Seleccionar nuevo
    btn.classList.add('seleccionado');

    animalSeleccionado = btn;
    idAnimalSeleccionado = Number(id);
}

function seleccionarCaracteristica(div, id) {

    // Verificar si eligió animal
    if (idAnimalSeleccionado === null) {
        alert("¡Primero elige un animal!");
        return;
    }

    // Comparación EXACTA
    if (Number(id) === idAnimalSeleccionado) {

        // ¡ACIERTO!
        div.style.backgroundColor = "#70db14";
        animalSeleccionado.style.backgroundColor = "#70db14";
        animalSeleccionado.style.color = "white";

        // Bloquear ya emparejados
        animalSeleccionado.onclick = null;
        div.onclick = null;

    } else {

        // ERROR
        alert("¡Casi! Sigue buscando...");

        div.style.backgroundColor = "#ffb3b3";
        animalSeleccionado.style.backgroundColor = "#ffb3b3";

        setTimeout(() => {
            div.style.backgroundColor = "";
            animalSeleccionado.style.backgroundColor = "";
        }, 500);
    }

    // LIMPIAR SIEMPRE
    document.querySelectorAll('.btn-juego-relacion')
        .forEach(b => b.classList.remove('seleccionado'));

    animalSeleccionado = null;
    idAnimalSeleccionado = null;
}