import express from "express"; 
import cors    from "cors";     

import Alumno from "./models/alumno.js";

import {
  sumar,
  restar,
  multiplicar,
  dividir
} from "./modules/matematica.js";

import {
  OMDBSearchByPage,
  OMDBSearchComplete,
  OMDBGetByImdbID
} from "./modules/omdb-wrapper.js";

const app  = express();
const port = 3000;            


app.use(cors());                 
app.use(express.json());         

app.get('/', (req, res) => {
  res.status(200).send('¡Ya estoy respondiendo!');
});

app.get('/saludar/:nombre', (req, res) => {
  const nombre = req.params.nombre;
  res.status(200).send(`Hola ${nombre}`);
});

app.get('/validarfecha/:anio/:mes/:dia', (req, res) => {
  const anio = parseInt(req.params.anio);
  const mes = parseInt(req.params.mes) - 1;
  const dia = parseInt(req.params.dia);
  const fecha = new Date(anio, mes, dia);
  if (
    fecha.getFullYear() === anio &&
    fecha.getMonth() === mes &&
    fecha.getDate() === dia
  ) {
    return res.status(200).send('Fecha válida');
  } else {
    return res.status(400).send('Fecha inválida');
  }
});
app.get('/matematica/sumar', (req, res) => {
  const n1 = parseInt(req.query.n1);
  const n2 = parseInt(req.query.n2);
  res.status(200).send(String(sumar(n1, n2))); 
});

app.get('/matematica/restar', (req, res) => {
  const n1 = parseInt(req.query.n1);
  const n2 = parseInt(req.query.n2);
  res.status(200).send(String(restar(n1, n2)));
});

app.get('/matematica/multiplicar', (req, res) => {
  const n1 = parseInt(req.query.n1);
  const n2 = parseInt(req.query.n2);
  res.status(200).send(String(multiplicar(n1, n2)));
});

app.get('/matematica/dividir', (req, res) => {
  const n1 = parseInt(req.query.n1);
  const n2 = parseInt(req.query.n2);
  if (n2 === 0) {
    return res.status(400).send('El divisor no puede ser cero'); 
  }
  res.status(200).send(String(dividir(n1, n2)));
});

app.get('/omdb/searchbypage', async (req, res) => {
  const { search, p } = req.query;
  try {
    const resultado = await OMDBSearchByPage(search, p);
    res.status(200).send(resultado);
  } catch (ex) {
    res.status(500).send({ respuesta: false, cantidadTotal: 0, datos: [] });
  }
});

app.get('/omdb/searchcomplete', async (req, res) => {
  const { search } = req.query;
  try {
    const resultado = await OMDBSearchComplete(search);
    res.status(200).send(resultado);
  } catch (ex) {
    res.status(500).send({ respuesta: false, cantidadTotal: 0, datos: [] });
  }
});

app.get('/omdb/getbyomdbid', async (req, res) => {
  const { imdbID } = req.query; 
  try {
    const resultado = await OMDBGetByImdbID(imdbID);
    res.status(200).send(resultado);
  } catch (ex) {
    res.status(500).send({ respuesta: false, cantidadTotal: 0, datos: [] });
  }
});
const alumnosArray = [
  new Alumno("Esteban Dido", "22888444", 20),
  new Alumno("Matias Queroso", "28946255", 51),
  new Alumno("Elba Calao", "32623391", 18)
]; 

app.get('/alumnos', (req, res) => {
  res.status(200).send(alumnosArray); 
});

app.get('/alumnos/:dni', (req, res) => {
  const { dni } = req.params;
  const alumno = alumnosArray.find(item => item.dni === dni); 
  if (!alumno) return res.status(404).send('Alumno Not Found'); 
  res.status(200).send(alumno);
});

app.post('/alumnos', (req, res) => {
  console.log({req, res })
  const { username, dni, edad } = req.body; 
  const nuevoAlumno = new Alumno(username, dni, edad);
  alumnosArray.push(nuevoAlumno);
  res.status(201).send('Created'); 
});

app.delete('/alumnos', (req, res) => {
  const { dni } = req.body; 
  const indice = alumnosArray.findIndex(item => item.dni === dni);
  if (indice < 0) return res.status(404).send('Alumno Not Found'); 
  alumnosArray.splice(indice, 1); 
  res.status(200).send('OK');
});

app.listen(port, () => {
  console.log(`Listening on http://localhost:${port}`);
});