import { obtenerPersonajes } from "./personajes-listado-api";
import { Personaje } from "./personajes-listado.model";

const crearElementoImagen = (imagen: string, nombre: string): HTMLImageElement => {
  const elementoImagen = document.createElement("img");
  elementoImagen.src = imagen;
  elementoImagen.alt = nombre;
  return elementoImagen;
};

const crearElementoParrafo = (texto: string): HTMLParagraphElement => {
  const parrafo = document.createElement("p");
  parrafo.textContent = texto;
  return parrafo;
};

const crearContenedorPersonaje = (personaje: Personaje): HTMLDivElement => {
  const elementoPersonaje = document.createElement("div");
  elementoPersonaje.classList.add("personaje-contenedor");

  const imagen = crearElementoImagen(
    `http://localhost:3000/${personaje.imagen}`,
    personaje.nombre
  );
  elementoPersonaje.appendChild(imagen);

  const nombre = crearElementoParrafo(`Nombre: ${personaje.nombre}`);
  elementoPersonaje.appendChild(nombre);

  const especialidad = crearElementoParrafo(`Especialidad: ${personaje.especialidad}`);
  elementoPersonaje.appendChild(especialidad);

  const habilidades = crearElementoParrafo(
    `Habilidades: ${personaje.habilidades}`
  );
  elementoPersonaje.appendChild(habilidades);

  return elementoPersonaje;
};

const pintarPersonajes = async (nombre: string): Promise<void> => {
  const personajes = await obtenerPersonajes(nombre);
  const listado = document.querySelector("#listado-personajes");

  if (listado && listado instanceof HTMLDivElement) {
    listado.innerHTML = "";
    personajes.forEach((personaje) => {
      listado.appendChild(crearContenedorPersonaje(personaje));
    });
  } else {
    throw new Error("No se ha encontrado el contenedor del listado");
  }
};

const filtrarPersonajes = (evento: Event): void => {
  evento.preventDefault();
  const filtro = document.querySelector("#filtro");

  if (filtro && filtro instanceof HTMLInputElement) {
    pintarPersonajes(filtro.value);
  }
};

const iniciarPagina = (): void => {
  pintarPersonajes("");

  const formulario = document.querySelector("#formulario");
  if (formulario && formulario instanceof HTMLFormElement) {
    formulario.addEventListener("submit", filtrarPersonajes);
  } else {
    throw new Error("No se ha encontrado el formulario");
  }
};

document.addEventListener("DOMContentLoaded", iniciarPagina);