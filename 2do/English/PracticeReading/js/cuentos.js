const cuentos = [
  {
    id: "fairy-garden",
    titulo: "Pip the Little Fairy",
    tema: "🧚‍♀️ Fairies & Magic",
    imagen: "./img/pip-fairy.webp",
    parrafos: [
      "Pip is a small fairy with blue wings. She lives inside a big yellow flower.",
      "Every morning, Pip wakes up and drinks sweet water from a green leaf.",
      "Today, she finds a sad baby ladybug on the grass. The little bug is lost.",
      "Pip uses her magic wand and makes a bridge of light. The ladybug walks home happy!"
    ],
    verbos: [
      {
        palabra: "Wake up",
        significado: "Despertar",
        ejemplo: "I wake up at seven in the morning.",
        traduccionEjemplo: "Me despierto a las siete de la mañana."
      },
      {
        palabra: "Drink",
        significado: "Beber / Tomar",
        ejemplo: "I drink water after I play.",
        traduccionEjemplo: "Tomo agua después de jugar."
      },
      {
        palabra: "Find",
        significado: "Encontrar",
        ejemplo: "I always find my toys in my room.",
        traduccionEjemplo: "Siempre encuentro mis juguetes en mi cuarto."
      }
    ],
    vocabulario: [
      {
        palabra: "Wings",
        significado: "Alas",
        ejemplo: "Birds use their wings to fly.",
        traduccionEjemplo: "Los pájaros usan sus alas para volar."
      },
      {
        palabra: "Leaf",
        significado: "Hoja (de planta)",
        ejemplo: "A green leaf falls from the tree.",
        traduccionEjemplo: "Una hoja verde cae del árbol."
      },
      {
        palabra: "Bridge",
        significado: "Puente",
        ejemplo: "We walk over the bridge to cross the park.",
        traduccionEjemplo: "Caminamos sobre el puente para cruzar el parque."
      }
    ],
    preguntas: [
      {
        pregunta: "Where does Pip live?",
        opciones: ["Inside a yellow flower", "Under a rock", "In a tall tree"],
        correcta: 0
      },
      {
        pregunta: "Who is lost on the grass?",
        opciones: ["A green frog", "A baby ladybug", "A little bird"],
        correcta: 1
      },
      {
        pregunta: "What does Pip make with her magic wand?",
        opciones: ["A big cake", "A bridge of light", "A blue hat"],
        correcta: 1
      }
    ]
  },
  {
    id: "brave-fox",
    titulo: "Barnaby and the Star Cave",
    tema: "🦊 Animals & Adventure",
    imagen: "./img/barnaby-fox.webp",
    parrafos: [
      "Barnaby is a red fox. He lives in the forest and likes to walk at night.",
      "Tonight, he sees shiny purple rocks near the river.",
      "He follows the rocks and enters a dark cave. Inside, white crystals shine like stars!",
      "Barnaby meets a nice owl. The owl gives him a small crystal to light his way home."
    ],
    verbos: [
      {
        palabra: "Walk",
        significado: "Caminar",
        ejemplo: "I walk to school with my mom.",
        traduccionEjemplo: "Camino a la escuela con mi mamá."
      },
      {
        palabra: "See",
        significado: "Ver",
        ejemplo: "I see many stars in the sky.",
        traduccionEjemplo: "Veo muchas estrellas en el cielo."
      },
      {
        palabra: "Give",
        significado: "Dar",
        ejemplo: "I give a hug to my family.",
        traduccionEjemplo: "Le doy un abrazo a mi familia."
      }
    ],
    vocabulario: [
      {
        palabra: "Forest",
        significado: "Bosque",
        ejemplo: "Many animals live in the forest.",
        traduccionEjemplo: "Muchos animales viven en el bosque."
      },
      {
        palabra: "River",
        significado: "Río",
        ejemplo: "Fish swim in the cold river.",
        traduccionEjemplo: "Los peces nadan en el río frío."
      },
      {
        palabra: "Owl",
        significado: "Búho",
        ejemplo: "The owl has big round eyes.",
        traduccionEjemplo: "El búho tiene ojos grandes y redondos."
      }
    ],
    preguntas: [
      {
        pregunta: "What color are the shiny rocks?",
        opciones: ["Red", "Purple", "Green"],
        correcta: 1
      },
      {
        pregunta: "What shines like stars inside the cave?",
        opciones: ["White crystals", "Yellow flowers", "Gold coins"],
        correcta: 0
      },
      {
        pregunta: "Who helps Barnaby light his way home?",
        opciones: ["A nice owl", "A big bear", "A little fairy"],
        correcta: 0
      }
    ]
  },
  {
    id: "luna-unicorn",
    titulo: "Luna and the Rainbow Cloud",
    tema: "🦄 Magic & Animals",
    imagen: "./img/luna-unicorn.webp",
    parrafos: [
      "Luna is a small white unicorn with a silver horn. She loves to run in the sky.",
      "One morning, a grey cloud covers the sun. The birds stop singing because it is dark.",
      "Luna jumps high and touches the cloud with her magic horn. Pink and gold lights fly out!",
      "The grey cloud turns into a big rainbow, and the warm sun shines again."
    ],
    verbos: [
      {
        palabra: "Run",
        significado: "Correr",
        ejemplo: "I run fast in the park.",
        traduccionEjemplo: "Corro rápido en el parque."
      },
      {
        palabra: "Jump",
        significado: "Saltar",
        ejemplo: "I like to jump on my bed.",
        traduccionEjemplo: "Me gusta saltar en mi cama."
      },
      {
        palabra: "Touch",
        significado: "Tocar",
        ejemplo: "Do not touch the hot stove.",
        traduccionEjemplo: "No toques la estufa caliente."
      }
    ],
    vocabulario: [
      {
        palabra: "Cloud",
        significado: "Nube",
        ejemplo: "That white cloud looks like a dog.",
        traduccionEjemplo: "Esa nube blanca parece un perro."
      },
      {
        palabra: "Dark",
        significado: "Oscuro",
        ejemplo: "My room is dark when I turn off the light.",
        traduccionEjemplo: "Mi cuarto está oscuro cuando apago la luz."
      },
      {
        palabra: "Rainbow",
        significado: "Arcoíris",
        ejemplo: "We see a rainbow after the rain.",
        traduccionEjemplo: "Vemos un arcoíris después de la lluvia."
      }
    ],
    preguntas: [
      {
        pregunta: "What color is Luna's horn?",
        opciones: ["Gold", "Silver", "Blue"],
        correcta: 1
      },
      {
        pregunta: "Why do the birds stop singing?",
        opciones: ["Because it is dark", "Because they are sleeping", "Because it is cold"],
        correcta: 0
      },
      {
        pregunta: "What does the grey cloud turn into?",
        opciones: ["A big castle", "A big rainbow", "A yellow star"],
        correcta: 1
      }
    ]
  },
  {
    id: "leo-treehouse",
    titulo: "Leo and the Secret Map",
    tema: "🗺️ Adventure",
    imagen: "./img/leo-map.webp",
    parrafos: [
      "Leo is a little squirrel who lives in a tall tree. He likes to look for treasures.",
      "Under some dry leaves, Leo finds an old paper map with a red X.",
      "He follows the map past three big rocks and crosses a small wood bridge.",
      "At the red X, Leo digs in the dirt and finds a box full of sweet nuts to eat!"
    ],
    verbos: [
      {
        palabra: "Look for",
        significado: "Buscar",
        ejemplo: "I look for my shoes under the table.",
        traduccionEjemplo: "Busco mis zapatos debajo de la mesa."
      },
      {
        palabra: "Cross",
        significado: "Cruzar",
        ejemplo: "We look both ways before we cross the street.",
        traduccionEjemplo: "Miramos a ambos lados antes de cruzar la calle."
      },
      {
        palabra: "Dig",
        significado: "Cavar / Escarbar",
        ejemplo: "Dogs like to dig in the sand.",
        traduccionEjemplo: "A los perros les gusta cavar en la arena."
      }
    ],
    vocabulario: [
      {
        palabra: "Squirrel",
        significado: "Ardilla",
        ejemplo: "The squirrel climbs the tree very fast.",
        traduccionEjemplo: "La ardilla sube al árbol muy rápido."
      },
      {
        palabra: "Treasure",
        significado: "Tesoro",
        ejemplo: "Pirates look for a hidden treasure.",
        traduccionEjemplo: "Los piratas buscan un tesoro escondido."
      },
      {
        palabra: "Nuts",
        significado: "Nueces / Semillas",
        ejemplo: "I eat nuts for a healthy snack.",
        traduccionEjemplo: "Como nueces como un bocadillo saludable."
      }
    ],
    preguntas: [
      {
        pregunta: "Where does Leo find the old map?",
        opciones: ["Inside a cave", "Under dry leaves", "In the river"],
        correcta: 1
      },
      {
        pregunta: "What does Leo cross to follow the map?",
        opciones: ["A small bridge", "A high mountain", "A flower garden"],
        correcta: 0
      },
      {
        pregunta: "What is inside the box at the red X?",
        opciones: ["Gold coins", "Magic wands", "Sweet nuts"],
        correcta: 2
      }
    ]
  },
  {
    id: "sparky-dragon",
    titulo: "Sparky the Tiny Dragon",
    tema: "🐉 Magic & Animals",
    imagen: "./img/sparky-dragon.webp",
    parrafos: [
      "Sparky is a small green dragon. He lives on a green hill and is very nice.",
      "Big dragons blow hot fire, but Sparky only blows shiny soap bubbles!",
      "One hot afternoon, the animals are very tired. Sparky blows cold bubbles into the air.",
      "The animals jump and pop the bubbles to feel fresh. Sparky smiles and feels happy!"
    ],
    verbos: [
      {
        palabra: "Blow",
        significado: "Soplar",
        ejemplo: "I blow the candles on my birthday cake.",
        traduccionEjemplo: "Soplo las velas en mi pastel de cumpleaños."
      },
      {
        palabra: "Pop",
        significado: "Reventar / Explotar",
        ejemplo: "My baby brother likes to pop bubbles.",
        traduccionEjemplo: "A mi hermanito le gusta reventar burbujas."
      },
      {
        palabra: "Smile",
        significado: "Sonreír",
        ejemplo: "I smile when I take a photo.",
        traduccionEjemplo: "Sonrío cuando me tomo una foto."
      }
    ],
    vocabulario: [
      {
        palabra: "Hill",
        significado: "Colina",
        ejemplo: "We roll down the grassy hill.",
        traduccionEjemplo: "Rodamos por la colina con pasto."
      },
      {
        palabra: "Fire",
        significado: "Fuego",
        ejemplo: "The camp fire keeps us warm.",
        traduccionEjemplo: "El fuego del campamento nos mantiene calientes."
      },
      {
        palabra: "Tired",
        significado: "Cansado",
        ejemplo: "I feel tired after swimming.",
        traduccionEjemplo: "Me siento cansado después de nadar."
      }
    ],
    preguntas: [
      {
        pregunta: "Where does Sparky live?",
        opciones: ["Inside a dark cave", "On a green hill", "Under the ocean"],
        correcta: 1
      },
      {
        pregunta: "What does Sparky blow instead of fire?",
        opciones: ["Snowflakes", "Soap bubbles", "Yellow stars"],
        correcta: 1
      },
      {
        pregunta: "How do the animals feel at the end?",
        opciones: ["Scared and cold", "Fresh and happy", "Angry and sleepy"],
        correcta: 1
      }
    ]
  },
  {
    id: "stella-star-fairy",
    titulo: "Stella and the Sleepy Moon",
    tema: "🧚‍♀️ Fairies & Adventure",
    imagen: "./img/stella-fairy.webp",
    parrafos: [
      "Stella is a night fairy with a shiny silver dress. Her job is to light the night sky.",
      "One night, the big round moon is very sleepy and does not wake up. The sky is dark.",
      "Stella flies up with her yellow light and sings a soft song to the moon.",
      "The moon opens its eyes, smiles at Stella, and shines over the sleeping houses."
    ],
    verbos: [
      {
        palabra: "Fly",
        significado: "Volar",
        ejemplo: "Airplanes fly high above the clouds.",
        traduccionEjemplo: "Los aviones vuelan alto sobre las nubes."
      },
      {
        palabra: "Sing",
        significado: "Cantar",
        ejemplo: "I sing my favorite song in the car.",
        traduccionEjemplo: "Canto mi canción favorita en el coche."
      },
      {
        palabra: "Open",
        significado: "Abrir",
        ejemplo: "Please open the door.",
        traduccionEjemplo: "Por favor abre la puerta."
      }
    ],
    vocabulario: [
      {
        palabra: "Dress",
        significado: "Vestido",
        ejemplo: "She wears a pretty blue dress.",
        traduccionEjemplo: "Ella usa un vestido azul bonito."
      },
      {
        palabra: "Moon",
        significado: "Luna",
        ejemplo: "We see the moon at night.",
        traduccionEjemplo: "Vemos la luna en la noche."
      },
      {
        palabra: "Sleepy",
        significado: "Con sueño / Dormilón",
        ejemplo: "I feel sleepy at nine o'clock.",
        traduccionEjemplo: "Tengo sueño a las nueve en punto."
      }
    ],
    preguntas: [
      {
        pregunta: "What color is Stella's dress?",
        opciones: ["Green", "Silver", "Red"],
        correcta: 1
      },
      {
        pregunta: "Why is the sky dark?",
        opciones: ["Because the moon is sleepy", "Because it is raining", "Because the sun is hiding"],
        correcta: 0
      },
      {
        pregunta: "What does Stella do to wake up the moon?",
        opciones: ["She rings a bell", "She sings a soft song", "She plays a drum"],
        correcta: 1
      }
    ]
  },  ,
  {
    id: "forest-market-shop",
    titulo: "Milo's Forest Market",
    tema: "🦊 Animals & Shopping",
    imagen: "./img/milo-market.webp",
    parrafos: [
      "Milo is a friendly bear who goes shopping for food at the forest market.",
      "He puts three orange carrots and two yellow peppers into his brown basket.",
      "Milo wants to make a sweet fruit salad, too. He asks the squirrel, 'Do you have any mangoes or pineapples?'",
      "The squirrel smiles and says, 'I do not have any pineapples, but I have some sweet mangoes and kiwis!'"
    ],
    verbos: [
      {
        palabra: "Go shopping",
        significado: "Ir de compras",
        ejemplo: "I go shopping with my dad on Saturday.",
        traduccionEjemplo: "Voy de compras con mi papá el sábado."
      },
      {
        palabra: "Put",
        significado: "Poner / Meter",
        ejemplo: "I put my books inside my backpack.",
        traduccionEjemplo: "Pongo mis libros dentro de mi mochila."
      },
      {
        palabra: "Want",
        significado: "Querer",
        ejemplo: "I want a cold glass of water.",
        traduccionEjemplo: "Quiero un vaso de agua fría."
      }
    ],
    vocabulario: [
      {
        palabra: "Market",
        significado: "Mercado",
        ejemplo: "We buy fresh food at the market.",
        traduccionEjemplo: "Compramos comida fresca en el mercado."
      },
      {
        palabra: "Basket",
        significado: "Canasta",
        ejemplo: "She carries apples in a small basket.",
        traduccionEjemplo: "Ella lleva manzanas en una canasta pequeña."
      },
      {
        palabra: "Salad",
        significado: "Ensalada",
        ejemplo: "My mom makes a delicious salad for lunch.",
        traduccionEjemplo: "Mi mamá hace una ensalada deliciosa para la comida."
      }
    ],
    preguntas: [
      {
        pregunta: "Where does Milo go shopping for food?",
        opciones: ["At the forest market", "Inside a dark cave", "At the beach"],
        correcta: 0
      },
      {
        pregunta: "How many carrots does Milo put in his basket?",
        opciones: ["Two carrots", "Three carrots", "Five carrots"],
        correcta: 1
      },
      {
        pregunta: "What fruit does the squirrel have?",
        opciones: ["Pineapples and lemons", "Mangoes and kiwis", "Coconuts and pears"],
        correcta: 1
      }
    ]
  },
  {
    id: "fairy-picnic-baskets",
    titulo: "Whose Picnic Bag Is This?",
    tema: "🧚‍♀️ Fairies & Magic",
    imagen: "./img/fairy-picnic.webp",
    parrafos: [
      "Tilly and Nora are two garden fairies. They bring food for a sunny picnic in the park.",
      "Tilly opens a green bag with two pears, three oranges, and some green peas. She asks, 'Whose bag is this?'",
      "Nora laughs and says, 'That green bag is mine! Yours is the pink bag next to the tree.'",
      "Tilly opens hers and finds sweet coconuts, yellow lemons, and a tiny magic cake to share."
    ],
    verbos: [
      {
        palabra: "Bring",
        significado: "Traer / Llevar",
        ejemplo: "I bring my lunch to school every day.",
        traduccionEjemplo: "Traigo mi almuerzo a la escuela todos los días."
      },
      {
        palabra: "Laugh",
        significado: "Reír",
        ejemplo: "We laugh when we play funny games.",
        traduccionEjemplo: "Nos reímos cuando jugamos juegos divertidos."
      },
      {
        palabra: "Share",
        significado: "Compartir",
        ejemplo: "I share my toys with my friends.",
        traduccionEjemplo: "Comparto mis juguetes con mis amigos."
      }
    ],
    vocabulario: [
      {
        palabra: "Picnic",
        significado: "Día de campo / Picnic",
        ejemplo: "We eat sandwiches on a blanket at our picnic.",
        traduccionEjemplo: "Comemos sándwiches sobre una manta en nuestro picnic."
      },
      {
        palabra: "Bag",
        significado: "Bolsa / Mochila",
        ejemplo: "My blue bag is on the chair.",
        traduccionEjemplo: "Mi bolsa azul está en la silla."
      },
      {
        palabra: "Tiny",
        significado: "Diminuto / Muy pequeño",
        ejemplo: "Look at that tiny ant on the floor.",
        traduccionEjemplo: "Mira esa hormiga diminuta en el piso."
      }
    ],
    preguntas: [
      {
        pregunta: "Whose bag is the green bag?",
        opciones: ["It is Tilly's", "It is Nora's", "It is the bird's"],
        correcta: 1
      },
      {
        pregunta: "What color is Tilly's bag?",
        opciones: ["Green", "Yellow", "Pink"],
        correcta: 2
      },
      {
        pregunta: "What is inside Tilly's bag?",
        opciones: ["Coconuts, lemons, and a cake", "Carrots and onions", "Mushrooms and corn"],
        correcta: 0
      }
    ]
  },
  {
    id: "magic-soup-pot",
    titulo: "The Magic Soup Adventure",
    tema: "🐉 Magic & Adventure",
    imagen: "./img/magic-soup.webp",
    parrafos: [
      "Oliver is a young wizard who wants to cook a magic soup for his hungry friends.",
      "He looks inside his kitchen cupboard. He has some corn, two onions, and four white mushrooms.",
      "Oliver asks his cat, 'Do we have any beans or cabbages for the pot?' The cat shakes its head.",
      "Oliver waves his wand, adds green limes to the pot, and the soup turns into warm golden magic!"
    ],
    verbos: [
      {
        palabra: "Cook",
        significado: "Cocinar",
        ejemplo: "My parents cook dinner in the kitchen.",
        traduccionEjemplo: "Mis papás cocinan la cena en la cocina."
      },
      {
        palabra: "Wave",
        significado: "Agitar / Mover (la mano o varita)",
        ejemplo: "I wave my hand to say hello.",
        traduccionEjemplo: "Muevo mi mano para decir hola."
      },
      {
        palabra: "Add",
        significado: "Agregar / Añadir",
        ejemplo: "We add milk to our cereal.",
        traduccionEjemplo: "Agregamos leche a nuestro cereal."
      }
    ],
    vocabulario: [
      {
        palabra: "Wizard",
        significado: "Mago",
        ejemplo: "The wizard wears a tall hat with stars.",
        traduccionEjemplo: "El mago usa un sombrero alto con estrellas."
      },
      {
        palabra: "Hungry",
        significado: "Hambriento / Con hambre",
        ejemplo: "I am hungry before lunchtime.",
        traduccionEjemplo: "Tengo hambre antes de la hora de comer."
      },
      {
        palabra: "Pot",
        significado: "Olla",
        ejemplo: "The hot soup is inside the big pot.",
        traduccionEjemplo: "La sopa caliente está dentro de la olla grande."
      }
    ],
    preguntas: [
      {
        pregunta: "What does Oliver want to cook?",
        opciones: ["A fruit salad", "A magic soup", "A sweet cake"],
        correcta: 1
      },
      {
        pregunta: "How many mushrooms does Oliver have?",
        opciones: ["Four mushrooms", "Two mushrooms", "Six mushrooms"],
        correcta: 0
      },
      {
        pregunta: "Does Oliver have any beans or cabbages?",
        opciones: ["Yes, he has many", "No, he does not have any", "Yes, inside his hat"],
        correcta: 1
      }
    ]
  }  ,
  {
    id: "fairy-forest-cafe",
    titulo: "The Magic Forest Café",
    tema: "🧚‍♀️ Magia y Comida",
    imagen: "./img/fairy-forest-cafe.webp",
    parrafos: [
      "Fairy Bella opens a magic café in the woods. She puts a clean plate, a bowl, a glass, a napkin, a fork, a knife, and a spoon on each table.",
      "Chef Fox cooks hot soup, tasty meatballs, sausages, potatoes, and green vegetables. Little Bear orders a big burger, crispy fries, and a fresh salad.",
      "For drinks, Bella brings cold water, sweet soda, and a strawberry milkshake. Everyone enjoys the yummy lunch together.",
      "Later, they share sweet fruit, creamy yoghurt, cheese and crackers, apple pie, and chocolate cake with vanilla ice cream."
    ],
    verbos: [
      {
        palabra: "Opens",
        significado: "Abre",
        ejemplo: "My mom opens the door in the morning.",
        traduccionEjemplo: "Mi mamá abre la puerta en la mañana."
      },
      {
        palabra: "Cooks",
        significado: "Cocina",
        ejemplo: "Dad cooks delicious pasta on Sundays.",
        traduccionEjemplo: "Papá cocina pasta deliciosa los domingos."
      },
      {
        palabra: "Share",
        significado: "Comparten",
        ejemplo: "We share our toys at school.",
        traduccionEjemplo: "Compartimos nuestros juguetes en la escuela."
      }
    ],
    vocabulario: [
      {
        palabra: "Woods",
        significado: "Bosque",
        ejemplo: "Many birds live in the green woods.",
        traduccionEjemplo: "Muchos pájaros viven en el bosque verde."
      },
      {
        palabra: "Tasty",
        significado: "Sabroso / Rico",
        ejemplo: "This red apple is very tasty.",
        traduccionEjemplo: "Esta manzana roja es muy sabrosa."
      },
      {
        palabra: "Sweet",
        significado: "Dulce",
        ejemplo: "My grandmother makes sweet cookies.",
        traduccionEjemplo: "Mi abuela hace galletas dulces."
      }
    ],
    preguntas: [
      {
        pregunta: "What does Fairy Bella put on each table?",
        opciones: ["Toys and books", "A plate, bowl, glass, napkin, fork, knife, and spoon", "Flowers and leaves"],
        correcta: 1
      },
      {
        pregunta: "What does Little Bear order?",
        opciones: ["A burger, fries, and salad", "Only hot soup", "Fish and rice"],
        correcta: 0
      },
      {
        pregunta: "What do they share at the end of the meal?",
        opciones: ["Bread and butter", "Fruit, yoghurt, cheese and crackers, apple pie, chocolate cake, and ice cream", "Pancakes and honey"],
        correcta: 1
      }
    ]
  }
  ,
  {
    id: "wizard-feast-adventure",
    titulo: "Oliver the Owl's Royal Feast",
    tema: "🦉 Aventura y Magia",
    imagen: "./img/wizard-feast-adventure.webp",
    parrafos: [
      "Oliver the Owl finds a magic wand near the river. He waves it to set a plate, a bowl, a glass, a napkin, a fork, a knife, and a spoon.",
      "With another spell, warm soup, meatballs, sausages, potatoes, and vegetables appear. His friend Bunny brings a burger, fries, and a green salad.",
      "They drink fresh water, fizzy soda, and a chocolate milkshake. The forest animals laugh and dance around the table.",
      "Finally, Oliver makes apple pie, chocolate cake, ice cream, fruit, yoghurt, and cheese and crackers for dessert."
    ],
    verbos: [
      {
        palabra: "Finds",
        significado: "Encuentra",
        ejemplo: "She finds her lost pencil under the desk.",
        traduccionEjemplo: "Ella encuentra su lápiz perdido debajo del escritorio."
      },
      {
        palabra: "Waves",
        significado: "Agita / Mueve",
        ejemplo: "The boy waves his hand to say hello.",
        traduccionEjemplo: "El niño agita su mano para decir hola."
      },
      {
        palabra: "Appear",
        significado: "Aparecen",
        ejemplo: "Bright stars appear in the night sky.",
        traduccionEjemplo: "Estrellas brillantes aparecen en el cielo nocturno."
      }
    ],
    vocabulario: [
      {
        palabra: "Magic wand",
        significado: "Varita mágica",
        ejemplo: "The fairy holds a shiny magic wand.",
        traduccionEjemplo: "El hada sostiene una varita mágica brillante."
      },
      {
        palabra: "River",
        significado: "Río",
        ejemplo: "Ducks swim in the cold river.",
        traduccionEjemplo: "Los patos nadan en el río frío."
      },
      {
        palabra: "Spell",
        significado: "Hechizo",
        ejemplo: "The friendly wizard casts a good spell.",
        traduccionEjemplo: "El mago amigable lanza un buen hechizo."
      }
    ],
    preguntas: [
      {
        pregunta: "Where does Oliver the Owl find a magic wand?",
        opciones: ["Near the river", "Inside a cave", "In a treehouse"],
        correcta: 0
      },
      {
        pregunta: "What does Bunny bring to the feast?",
        opciones: ["Pizza and tacos", "A burger, fries, and a green salad", "Cereal and milk"],
        correcta: 1
      },
      {
        pregunta: "What does Oliver make for dessert?",
        opciones: ["Candy and popcorn", "Apple pie, chocolate cake, ice cream, fruit, yoghurt, and cheese and crackers", "Jelly and donuts"],
        correcta: 1
      }
    ]
  }  ,
  {
    id: "cloud-castle-banquet",
    titulo: "The Cloud Castle Banquet",
    tema: "🦄 Fantasía y Aventura",
    imagen: "./img/cloud-castle-banquet.webp",
    parrafos: [
      "Ruby the Unicorn flies to a shiny cloud castle. She sets a plate, a bowl, a glass, a napkin, a fork, a knife, and a spoon.",
      "Magic fairies serve hot soup, meatballs, sausages, potatoes, and vegetables. Baby Dragon eats a tasty burger, golden fries, and a crunchy salad.",
      "They drink clear water, bubbly soda, and a banana milkshake. Everyone smiles and tells funny stories.",
      "After lunch, they taste fresh fruit, sweet yoghurt, cheese and crackers, warm apple pie, chocolate cake, and cold ice cream."
    ],
    verbos: [
      {
        palabra: "Flies",
        significado: "Vuela",
        ejemplo: "A small blue bird flies over the garden.",
        traduccionEjemplo: "Un pequeño pájaro azul vuela sobre el jardín."
      },
      {
        palabra: "Serve",
        significado: "Sirven",
        ejemplo: "They serve warm bread at the restaurant.",
        traduccionEjemplo: "Ellos sirven pan calientito en el restaurante."
      },
      {
        palabra: "Taste",
        significado: "Prueban",
        ejemplo: "We taste different flavors of juice.",
        traduccionEjemplo: "Probamos diferentes sabores de jugo."
      }
    ],
    vocabulario: [
      {
        palabra: "Castle",
        significado: "Castillo",
        ejemplo: "The king and queen live in a big castle.",
        traduccionEjemplo: "El rey y la reina viven en un gran castillo."
      },
      {
        palabra: "Cloud",
        significado: "Nube",
        ejemplo: "Look at that white cloud shaped like a dog.",
        traduccionEjemplo: "Mira esa nube blanca con forma de perro."
      },
      {
        palabra: "Crunchy",
        significado: "Crujiente",
        ejemplo: "Carrots are very crunchy and healthy.",
        traduccionEjemplo: "Las zanahorias son muy crujientes y saludables."
      }
    ],
    preguntas: [
      {
        pregunta: "Where does Ruby the Unicorn fly?",
        opciones: ["To a dark cave", "To a shiny cloud castle", "To the deep ocean"],
        correcta: 1
      },
      {
        pregunta: "What does Baby Dragon eat?",
        opciones: ["A burger, fries, and a salad", "Fish and noodles", "Eggs and toast"],
        correcta: 0
      },
      {
        pregunta: "What do they do after lunch?",
        opciones: ["They go to sleep", "They taste fruit, yoghurt, cheese and crackers, apple pie, chocolate cake, and ice cream", "They fly back home"],
        correcta: 1
      }
    ]
  }
  ,
  {
    id: "gnome-birthday-picnic",
    titulo: "Gnome Toby's Birthday Picnic",
    tema: "🍄 Magia y Amigos",
    imagen: "./img/gnome-birthday-picnic.webp",
    parrafos: [
      "Toby the Gnome celebrates his birthday under a giant mushroom. His friends bring a plate, a bowl, a glass, a napkin, a fork, a knife, and a spoon.",
      "Squirrel cooks yummy soup, meatballs, sausages, potatoes, and vegetables. Turtle carries a big burger, crispy fries, and a fresh salad.",
      "Toby pours pure water, orange soda, and a vanilla milkshake. Little fairies sprinkle magic dust over the food.",
      "Finally, they enjoy sweet fruit, cold yoghurt, cheese and crackers, apple pie, chocolate cake, and strawberry ice cream."
    ],
    verbos: [
      {
        palabra: "Celebrates",
        significado: "Celebra",
        ejemplo: "My family celebrates my birthday in July.",
        traduccionEjemplo: "Mi familia celebra mi cumpleaños en julio."
      },
      {
        palabra: "Carries",
        significado: "Carga / Lleva",
        ejemplo: "The boy carries his heavy backpack to school.",
        traduccionEjemplo: "El niño lleva su mochila pesada a la escuela."
      },
      {
        palabra: "Pours",
        significado: "Sirve (líquidos)",
        ejemplo: "She pours milk into her cereal bowl.",
        traduccionEjemplo: "Ella sirve leche en su tazón de cereal."
      }
    ],
    vocabulario: [
      {
        palabra: "Gnome",
        significado: "Gnomo / Duende",
        ejemplo: "There is a tiny statue of a gnome in the garden.",
        traduccionEjemplo: "Hay una pequeña estatua de un gnomo en el jardín."
      },
      {
        palabra: "Mushroom",
        significado: "Hongo / Seta",
        ejemplo: "A red mushroom grows near the old tree.",
        traduccionEjemplo: "Un hongo rojo crece cerca del árbol viejo."
      },
      {
        palabra: "Magic dust",
        significado: "Polvo mágico",
        ejemplo: "The fairy uses magic dust to fly.",
        traduccionEjemplo: "El hada usa polvo mágico para volar."
      }
    ],
    preguntas: [
      {
        pregunta: "Where does Toby the Gnome celebrate his birthday?",
        opciones: ["Inside a boat", "Under a giant mushroom", "On top of a mountain"],
        correcta: 1
      },
      {
        pregunta: "Who carries the burger, fries, and salad?",
        opciones: ["Turtle", "Squirrel", "Toby"],
        correcta: 0
      },
      {
        pregunta: "What do little fairies sprinkle over the food?",
        opciones: ["Sugar and salt", "Magic dust", "Flower petals"],
        correcta: 1
      }
    ]
  }


];

