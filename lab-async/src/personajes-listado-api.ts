import axios from "axios";
import { Personaje } from "./personajes-listado.model";

const URL_PERSONAJES = "http://localhost:3000/personajes";

export const obtenerPersonajes = async (nombre: string): Promise<Personaje[]> => {
  const url = nombre ? `${URL_PERSONAJES}?nombre_like=${nombre}` : URL_PERSONAJES;

  try {
    const { data } = await axios.get(url);
    return data;
  } catch (error) {
    throw new Error("Error al obtener los personajes");
  }
};