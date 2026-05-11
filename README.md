# GretitaMiLove

Proyecto realizado con React y Vite sobre carlinos o pugs. La aplicacion muestra una lista de perros, una pagina de detalle dinamica para cada uno, un formulario para anadir nuevos datos y una imagen obtenida desde una API publica.

## Tecnologias usadas

- React
- Vite
- React Router DOM
- Context API
- CSS

## Funcionalidades principales

- Navegacion entre paginas con `react-router-dom`
- Pagina de detalle dinamica segun el pug seleccionado
- Uso de varios estados con sentido dentro de la aplicacion
- Peticion a una API publica con `useEffect`
- Custom hook para cargar una imagen aleatoria
- Formulario controlado para anadir nuevos pugs
- Componentes reutilizables para botones, tarjetas y secciones
- Diseno responsive para movil, tablet y escritorio

## Estructura

- `src/pages`: paginas principales
- `src/componentes`: componentes reutilizables
- `src/context`: contexto global con la informacion de los pugs
- `src/hooks`: custom hook para la imagen

## API utilizada

Se ha usado la API publica de Dog CEO:

[https://dog.ceo/dog-api/](https://dog.ceo/dog-api/)

## Como ejecutar el proyecto

1. Instalar dependencias con `npm install`
2. Ejecutar el proyecto con `npm run dev`
3. Crear la build con `npm run build`

## Autora

Andrea Simon Crespo
