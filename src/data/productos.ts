import type { product } from "../types/Products"

export const products:product[]=[
  {
    "id": 1,
    "title": "Pizza de jamon y maiz",
    "image": new URL('../assets/jamon-maiz.jpeg', import.meta.url).href,
    "price": 550,
    "categoria": "comidas",
    "description": "Pizza de jamon y maiz grande",
    "stock": 50
  },
  {
    "id": 2,
    "title": "Pizza especial",
    "image": new URL('../assets/especial.jpeg', import.meta.url).href,
    "price": 800,
    "categoria": "comidas",
    "description": "Pizza especial grande",
    "stock": 50
  },
  {
    "id": 3,
    "title": "calzon",
    "image": new URL('../assets/calzon.jpeg', import.meta.url).href,
    "price": 350,
    "categoria": "comidas",
    "description": "calzon con peperoni",
    "stock": 50
  },
  {
    "id": 4,
    "title": "pizza de vegetales",
    "image": new URL('../assets/vegetales.jpeg', import.meta.url).href,
    "price": 600,
    "categoria": "comidas",
    "description": "Pizza de vegetales grande",
    "stock": 50
  },
  {
    "id": 5,
    "title": "refresco",
    "image": new URL('../assets/refresco-country.jpg', import.meta.url).href,
    "price": 25,
    "categoria": "bebida",
    "description": "refresco country clud",
    "stock": 25
  },
  {
    "id": 6,
    "title": "Pizza hawaiana",
    "image": new URL('../assets/pizza-hawaiana.jpg', import.meta.url).href,
    "price": 700,
    "categoria": "comidas",
    "description": "Pizza con jamón y piña grande",
    "stock": 40
  },
  {
    "id": 7,
    "title": "Pizza de pepperoni",
    "image": new URL('../assets/peperoni.jpg', import.meta.url).href,
    "price": 600,
    "categoria": "comidas",
    "description": "Pizza clásica de pepperoni grande",
    "stock": 50
  },
  {
    "id": 8,
    "title": "Pizza cuatro quesos",
    "image": new URL('../assets/cuatro-queso.jpg', import.meta.url).href,
    "price": 800,
    "categoria": "comidas",
    "description": "Pizza con mezcla de cuatro quesos",
    "stock": 30
  },
  {
    "id": 9,
    "title": "Pizza BBQ",
    "image": new URL('../assets/BBQ.jpg', import.meta.url).href,
    "price": 750,
    "categoria": "comidas",
    "description": "Pizza con pollo y salsa BBQ",
    "stock": 35
  },
  {
    "id": 10,
    "title": "Pizza de pollo",
    "image": new URL('../assets/pollo.jpg', import.meta.url).href,
    "price": 750,
    "categoria": "comidas",
    "description": "Pizza con pollo y queso",
    "stock": 45
  },
  {
    "id": 11,
    "title": "Pizza suprema",
    "image": new URL('../assets/suprema.jpg', import.meta.url).href,
    "price": 950,
    "categoria": "comidas",
    "description": "Pizza con todos los ingredientes",
    "stock": 25
  },
  {
    "id": 12,
    "title": "Pizza margarita",
    "image": new URL('../assets/margarita.jpg', import.meta.url).href,
    "price": 600,
    "categoria": "comidas",
    "description": "Pizza con tomate, albahaca y queso",
    "stock": 50
  },
  {
    "id": 13,
    "title": "especial con borde",
    "image": new URL('../assets/especial-borde.jpeg', import.meta.url).href,
    "price": 1050,
    "categoria": "comidas",
    "description": "pizza especial con el borde queso",
    "stock": 25
  },
  {
    "id": 14,
    "title": "mozzarela stick",
    "image": new URL('../assets/mozzarela-stick.jpg', import.meta.url).href,
    "price": 350,
    "categoria": "comidas",
    "description": "palitos pequeño de queso con ajo",
    "stock": 30
  },
  {
    "id": 15,
    "title": "Pizza de bacon",
    "image": new URL('../assets/bacon.jpg', import.meta.url).href,
    "price": 700,
    "categoria": "comidas",
    "description": "Pizza con bacon crujiente",
    "stock": 30
  },
  {
    "id": 16,
    "title": "coca cola",
    "image": new URL('../assets/coca-cola.png', import.meta.url).href,
    "price": 150,
    "categoria": "bebida",
    "description": "refresco cocacola grande",
    "stock": 40
  },
  {
    "id": 17,
    "title": "Pizza de camarones",
    "image": new URL('../assets/camarones.jpg', import.meta.url).href,
    "price": 1000,
    "categoria": "comidas",
    "description": "Pizza con camarones y queso",
    "stock": 20
  },
  {
    "id": 18,
    "title": "Pizza doble queso",
    "image": new URL('../assets/doble-queso.jpg', import.meta.url).href,
    "price": 750,
    "categoria": "comidas",
    "description": "Pizza con extra queso",
    "stock": 40
  },
  {
    "id": 19,
    "title": "Pizza picante",
    "image": new URL('../assets/pizza-picante.jpg', import.meta.url).href,
    "price": 800,
    "categoria": "comidas",
    "description": "Pizza con ingredientes picantes",
    "stock": 35
  },
  {
    "id": 20,
    "title": " jamon con borde",
    "image": new URL('../assets/jamon-borde.jpeg', import.meta.url).href,
    "price": 750,
    "categoria": "comidas",
    "description": "Pizza con el borde de queso",
    "stock": 25
  }

  
]