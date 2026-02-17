const card = document.getElementById('card-dinamica');
// Corregido: .content en lugar de .contect
const templateCard = document.getElementById('template-card').content; 
const btnNext = document.getElementById('btnNext');
const btnPrev = document.getElementById('btnPrev');

let nextUrl = 'https://rickandmortyapi.com/api/character';
let prevUrl = null; 

document.addEventListener('DOMContentLoaded', () => {
    cargarDatos(nextUrl);
});

const cargarDatos = async (url) => {
    try {
        loadingData(true);

        const response = await fetch(url); 
        const datos = await response.json();
        
        console.log('@@@ datos => ', datos);
        

        nextUrl = datos.info.next; 
        prevUrl = datos.info.prev; 
        
        dibujarPersonajes(datos.results);
    } catch (error) {
        console.error('@@@ error => ', error);
    } finally {
        loadingData(false);
    }
}

const loadingData = (estado) => {
    const loading = document.getElementById('loading');
    if(estado) {
        loading.classList.remove('d-none');
    } else {
        loading.classList.add('d-none'); 
    }
}

const dibujarPersonajes = (datos) => {
    const fragment = document.createDocumentFragment();
    card.textContent = ''; 
    
    datos.forEach((personaje) => {
        const clone = templateCard.cloneNode(true);
        clone.querySelector('img').setAttribute('src', personaje.image);
        clone.querySelector('img').setAttribute('alt', personaje.name);
        clone.querySelector('h5').textContent = personaje.name;
        clone.querySelector('p').textContent = personaje.species;

        fragment.appendChild(clone);
    });
    card.appendChild(fragment);
}

btnNext.addEventListener('click', () => {
    if(nextUrl && nextUrl !== '') { 
        cargarDatos(nextUrl);
    } else {
        alert('No hay mas', nextUrl)
    }
});

btnPrev.addEventListener('click', () => {
console.log('@@@ prevUrl =>', prevUrl)
    if(prevUrl && prevUrl !== '') { 
        cargarDatos(prevUrl);
    } else {
        alert ('No hay antes', prevUrl)
    }
});