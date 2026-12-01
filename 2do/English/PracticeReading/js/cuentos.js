const cuentos = [
  {
    id: "fairy-garden",
    titulo: "Pip the Little Fairy",
    tema: "🧚‍♀️ Fairies & Magic",
    imagen: "./img/pip-fairy.webp",
    parrafos: [
      "Pip is a tiny fairy with bright blue wings. She lives inside a big yellow flower.",
      "Every morning, Pip wakes up and drinks sweet dew from a green leaf.",
      "Today, she finds a lost baby ladybug under a mushroom. The ladybug is sad.",
      "Pip waves her magic wand and makes a glowing bridge of light. The ladybug walks home safely!"
    ],
    vocabulario: [
      { palabra: "Wings", significado: "Alas" },
      { palabra: "Leaf", significado: "Hoja" },
      { palabra: "Ladybug", significado: "Catarina / Mariquita" },
      { palabra: "Magic wand", significado: "Varita mágica" }
    ],
    preguntas: [
      {
        pregunta: "Where does Pip live?",
        opciones: ["Inside a yellow flower", "Under a rock", "In a tall tree"],
        correcta: 0
      },
      {
        pregunta: "Who is lost under a mushroom?",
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
      "Barnaby is a curious red fox who loves exploring the Whispering Woods.",
      "One night, he sees a trail of glowing purple stones near the river.",
      "He follows the stones into a secret cave. Inside, hundreds of crystals shine like stars!",
      "Barnaby meets a friendly owl who gives him a crystal to light his way back home."
    ],
    vocabulario: [
      { palabra: "Woods", significado: "Bosque" },
      { palabra: "River", significado: "Río" },
      { palabra: "Cave", significado: "Cueva" },
      { palabra: "Owl", significado: "Búho" }
    ],
    preguntas: [
      {
        pregunta: "What color are the glowing stones?",
        opciones: ["Red", "Purple", "Green"],
        correcta: 1
      },
      {
        pregunta: "What shines like stars inside the cave?",
        opciones: ["Fireflies", "Crystals", "Gold coins"],
        correcta: 1
      },
      {
        pregunta: "Who helps Barnaby light his way home?",
        opciones: ["A friendly owl", "A bear", "A fairy"],
        correcta: 0
      }
    ]
  }  ,
  {
    id: "luna-unicorn",
    titulo: "Luna and the Rainbow Cloud",
    tema: "🦄 Magic & Animals",
    imagen: "./img/luna-unicorn.webp",
    parrafos: [
      "Luna is a small white unicorn with a shiny silver horn. She loves running in the sky.",
      "One morning, a grey cloud covers the sun. The birds stop singing because it is dark.",
      "Luna jumps high and taps the cloud with her magic horn. Sparks of pink and gold fly everywhere!",
      "The grey cloud turns into a bright rainbow, and the warm sun shines again."
    ],
    vocabulario: [
      { palabra: "Horn", significado: "Cuerno" },
      { palabra: "Cloud", significado: "Nube" },
      { palabra: "Dark", significado: "Oscuro" },
      { palabra: "Rainbow", significado: "Arcoíris" }
    ],
    preguntas: [
      {
        pregunta: "What color is Luna's horn?",
        opciones: ["Gold", "Silver", "Blue"],
        correcta: 1
      },
      {
        pregunta: "Why do the birds stop singing?",
        opciones: ["Because it is dark", "Because they are sleeping", "Because it is snowing"],
        correcta: 0
      },
      {
        pregunta: "What does the grey cloud turn into?",
        opciones: ["A big castle", "A bright rainbow", "A yellow star"],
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
      "Leo is a little squirrel who lives in a tall oak tree. He loves finding treasures.",
      "Under a pile of dry leaves, Leo finds an old paper map with a red X.",
      "He follows the map past three big rocks and crosses a small wooden bridge.",
      "At the red X, Leo digs in the dirt and finds a chest full of sweet acorns for winter!"
    ],
    vocabulario: [
      { palabra: "Squirrel", significado: "Ardilla" },
      { palabra: "Treasure", significado: "Tesoro" },
      { palabra: "Bridge", significado: "Puente" },
      { palabra: "Acorn", significado: "Bellota" }
    ],
    preguntas: [
      {
        pregunta: "Where does Leo find the old map?",
        opciones: ["Inside a cave", "Under dry leaves", "In the river"],
        correcta: 1
      },
      {
        pregunta: "What does Leo cross to follow the map?",
        opciones: ["A wooden bridge", "A high mountain", "A flower garden"],
        correcta: 0
      },
      {
        pregunta: "What is inside the treasure chest?",
        opciones: ["Gold coins", "Magic wands", "Sweet acorns"],
        correcta: 2
      }
    ]
  }  ,
  {
    id: "sparky-dragon",
    titulo: "Sparky the Tiny Dragon",
    tema: "🐉 Magic & Animals",
    imagen: "./img/sparky-dragon.webp",
    parrafos: [
      "Sparky is a small green dragon who lives on top of a grassy hill. He is very friendly.",
      "All the big dragons can breathe hot fire, but Sparky only blows shiny soap bubbles!",
      "One hot afternoon, the forest animals are thirsty and tired. Sparky blows hundreds of cool bubbles into the air.",
      "The animals jump and pop the bubbles to cool down. Sparky feels proud of his special magic!"
    ],
    vocabulario: [
      { palabra: "Hill", significado: "Colina" },
      { palabra: "Fire", significado: "Fuego" },
      { palabra: "Bubbles", significado: "Burbujas" },
      { palabra: "Thirsty", significado: "Sediento" }
    ],
    preguntas: [
      {
        pregunta: "Where does Sparky live?",
        opciones: ["Inside a dark cave", "On top of a grassy hill", "Under the ocean"],
        correcta: 1
      },
      {
        pregunta: "What does Sparky blow instead of fire?",
        opciones: ["Snowflakes", "Soap bubbles", "Yellow stars"],
        correcta: 1
      },
      {
        pregunta: "How do the forest animals feel at the end?",
        opciones: ["Scared and cold", "Happy and cool", "Angry and sleepy"],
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
      "Stella is a night fairy with a dress made of silver stardust. Her job is to light the sky.",
      "One evening, the big round moon is too sleepy to wake up. The night sky is completely black.",
      "Stella flies up with her glowing lantern and sings a soft lullaby to the moon.",
      "The moon opens its eyes, smiles at Stella, and shines brightly over the sleeping town."
    ],
    vocabulario: [
      { palabra: "Stardust", significado: "Polvo de estrellas" },
      { palabra: "Moon", significado: "Luna" },
      { palabra: "Lantern", significado: "Linterna / Farol" },
      { palabra: "Lullaby", significado: "Canción de cuna" }
    ],
    preguntas: [
      {
        pregunta: "What is Stella's dress made of?",
        opciones: ["Green leaves", "Silver stardust", "Blue water"],
        correcta: 1
      },
      {
        pregunta: "Why is the night sky completely black?",
        opciones: ["Because the moon is too sleepy", "Because it is raining", "Because the sun is hiding"],
        correcta: 0
      },
      {
        pregunta: "What does Stella use to wake up the moon?",
        opciones: ["A magic bell", "A glowing lantern and a lullaby", "A loud drum"],
        correcta: 1
      }
    ]
  }
];
