const DEFAULT_DECKS = [
  {
    id: "ingles-frutas-verduras",
    title: "Inglés: Frutas y Verduras 🥕🍓",
    category: "Inglés",
    lang: "en-US",
    pairs: [
      { a: { type: "text", value: "Bean", speak: "Bean" }, b: { type: "emoji", value: "🫘" } },
      { a: { type: "text", value: "Cabbage", speak: "Cabbage" }, b: { type: "emoji", value: "🥬" } },
      { a: { type: "text", value: "Carrot", speak: "Carrot" }, b: { type: "emoji", value: "🥕" } },
      { a: { type: "text", value: "Corn", speak: "Corn" }, b: { type: "emoji", value: "🌽" } },
      { a: { type: "text", value: "Mushroom", speak: "Mushroom" }, b: { type: "emoji", value: "🍄" } },
      { a: { type: "text", value: "Onion", speak: "Onion" }, b: { type: "emoji", value: "🧅" } },
      { a: { type: "text", value: "Pea", speak: "Pea" }, b: { type: "emoji", value: "🫛" } },
      { a: { type: "text", value: "Pepper", speak: "Pepper" }, b: { type: "emoji", value: "🫑" } },
      { a: { type: "text", value: "Coconut", speak: "Coconut" }, b: { type: "emoji", value: "🥥" } },
      { a: { type: "text", value: "Kiwi", speak: "Kiwi" }, b: { type: "emoji", value: "🥝" } },
      { a: { type: "text", value: "Lemon", speak: "Lemon" }, b: { type: "emoji", value: "🍋" } },
      { a: { type: "text", value: "Lime", speak: "Lime" }, b: { type: "emoji", value: "🍋‍🟩" } }, // Sugerencia: imagen de limón verde
      { a: { type: "text", value: "Mango", speak: "Mango" }, b: { type: "emoji", value: "🥭" } },
      { a: { type: "text", value: "Orange", speak: "Orange" }, b: { type: "emoji", value: "🍊" } },
      { a: { type: "text", value: "Pear", speak: "Pear" }, b: { type: "emoji", value: "🍐" } },
      { a: { type: "text", value: "Pineapple", speak: "Pineapple" }, b: { type: "emoji", value: "🍍" } }
    ]
  },
  {
    id: "ingles-comida-mesa",
    title: "Inglés: Comida y Mesa 🍽️🍔",
    category: "Inglés",
    lang: "en-US",
    pairs: [
      { a: { type: "text", value: "Bowl", speak: "Bowl" }, b: { type: "emoji", value: "🥣" } },
      { a: { type: "text", value: "Fork", speak: "Fork" }, b: { type: "emoji", value: "🍴" } }, // Sugerencia: imagen de tenedor solo
      { a: { type: "text", value: "Glass", speak: "Glass" }, b: { type: "emoji", value: "🥛" } },
      { a: { type: "text", value: "Knife", speak: "Knife" }, b: { type: "emoji", value: "🔪" } },
      { a: { type: "text", value: "Plate", speak: "Plate" }, b: { type: "emoji", value: "🍽️" } },
      { a: { type: "text", value: "Napkin", speak: "Napkin" }, b: { type: "emoji", value: "🧻" } }, // Sugerencia: imagen de servilleta
      { a: { type: "text", value: "Spoon", speak: "Spoon" }, b: { type: "emoji", value: "🥄" } },
      { a: { type: "text", value: "Meatball", speak: "Meatball" }, b: { type: "emoji", value: "🧆" } }, // Sugerencia: imagen de albóndiga
      { a: { type: "text", value: "Potato", speak: "Potato" }, b: { type: "emoji", value: "🥔" } },
      { a: { type: "text", value: "Sausage", speak: "Sausage" }, b: { type: "emoji", value: "🌭" } },
      { a: { type: "text", value: "Soup", speak: "Soup" }, b: { type: "emoji", value: "🍲" } },
      { a: { type: "text", value: "Vegetables", speak: "Vegetables" }, b: { type: "emoji", value: "🥦🥕" } },
      { a: { type: "text", value: "Apple pie", speak: "Apple pie" }, b: { type: "emoji", value: "🥧" } },
      { a: { type: "text", value: "Cheese and crackers", speak: "Cheese and crackers" }, b: { type: "emoji", value: "🧀🍘" } },
      { a: { type: "text", value: "Chocolate cake", speak: "Chocolate cake" }, b: { type: "emoji", value: "🎂" } },
      { a: { type: "text", value: "Fruit", speak: "Fruit" }, b: { type: "emoji", value: "🍇🍓" } },
      { a: { type: "text", value: "Ice cream", speak: "Ice cream" }, b: { type: "emoji", value: "🍨" } },
      { a: { type: "text", value: "Yoghurt", speak: "Yoghurt" }, b: { type: "emoji", value: "🥛🥄" } }, // Sugerencia: imagen de yogur
      { a: { type: "text", value: "Burger", speak: "Burger" }, b: { type: "emoji", value: "🍔" } },
      { a: { type: "text", value: "Fries", speak: "Fries" }, b: { type: "emoji", value: "🍟" } },
      { a: { type: "text", value: "Salad", speak: "Salad" }, b: { type: "emoji", value: "🥗" } },
      { a: { type: "text", value: "Milkshake", speak: "Milkshake" }, b: { type: "emoji", value: "🥤" } },
      { a: { type: "text", value: "Soda", speak: "Soda" }, b: { type: "emoji", value: "🥫" } },
      { a: { type: "text", value: "Water", speak: "Water" }, b: { type: "emoji", value: "💧" } }
    ]
  },
  {
    id: "ingles-animales",
    title: "Inglés: Animales 🐾🦄",
    category: "Inglés",
    lang: "en-US",
    pairs: [
      { a: { type: "text", value: "Butterfly", speak: "Butterfly" }, b: { type: "emoji", value: "🦋" } },
      { a: { type: "text", value: "Turtle", speak: "Turtle" }, b: { type: "emoji", value: "🐢" } },
      { a: { type: "text", value: "Dolphin", speak: "Dolphin" }, b: { type: "emoji", value: "🐬" } },
      { a: { type: "text", value: "Elephant", speak: "Elephant" }, b: { type: "emoji", value: "🐘" } },
      { a: { type: "text", value: "Rabbit", speak: "Rabbit" }, b: { type: "emoji", value: "🐰" } },
      { a: { type: "text", value: "Penguin", speak: "Penguin" }, b: { type: "emoji", value: "🐧" } },
      { a: { type: "text", value: "Lion", speak: "Lion" }, b: { type: "emoji", value: "🦁" } },
      { a: { type: "text", value: "Monkey", speak: "Monkey" }, b: { type: "emoji", value: "🐵" } },
      { a: { type: "text", value: "Owl", speak: "Owl" }, b: { type: "emoji", value: "🦉" } },
      { a: { type: "text", value: "Frog", speak: "Frog" }, b: { type: "emoji", value: "🐸" } }
    ]
  },
  {
    id: "espanol-sinonimos",
    title: "Español: Sinónimos ✨",
    category: "Español",
    lang: "es-MX",
    pairs: [
      { a: { type: "text", value: "Feliz", emoji: "😄", speak: "Feliz" }, b: { type: "text", value: "Contento", emoji: "😊", speak: "Contento" } },
      { a: { type: "text", value: "Rápido", emoji: "⚡", speak: "Rápido" }, b: { type: "text", value: "Veloz", emoji: "🐆", speak: "Veloz" } },
      { a: { type: "text", value: "Bonito", emoji: "🌸", speak: "Bonito" }, b: { type: "text", value: "Hermoso", emoji: "✨", speak: "Hermoso" } },
      { a: { type: "text", value: "Saltar", emoji: "🦘", speak: "Saltar" }, b: { type: "text", value: "Brincar", emoji: "🐇", speak: "Brincar" } },
      { a: { type: "text", value: "Enorme", emoji: "🐋", speak: "Enorme" }, b: { type: "text", value: "Gigante", emoji: "🦕", speak: "Gigante" } },
      { a: { type: "text", value: "Iniciar", emoji: "🚦", speak: "Iniciar" }, b: { type: "text", value: "Comenzar", emoji: "🚀", speak: "Comenzar" } },
      { a: { type: "text", value: "Sencillo", emoji: "👌", speak: "Sencillo" }, b: { type: "text", value: "Fácil", emoji: "🌟", speak: "Fácil" } },
      { a: { type: "text", value: "Mirar", emoji: "👀", speak: "Mirar" }, b: { type: "text", value: "Observar", emoji: "🔭", speak: "Observar" } }
    ]
  },
  {
    id: "espanol-antonimos",
    title: "Español: Antónimos 🔄",
    category: "Español",
    lang: "es-MX",
    pairs: [
      { a: { type: "text", value: "Día", emoji: "☀️", speak: "Día" }, b: { type: "text", value: "Noche", emoji: "🌙", speak: "Noche" } },
      { a: { type: "text", value: "Frío", emoji: "🧊", speak: "Frío" }, b: { type: "text", value: "Caliente", emoji: "🔥", speak: "Caliente" } },
      { a: { type: "text", value: "Grande", emoji: "🐘", speak: "Grande" }, b: { type: "text", value: "Pequeño", emoji: "🐜", speak: "Pequeño" } },
      { a: { type: "text", value: "Subir", emoji: "⬆️", speak: "Subir" }, b: { type: "text", value: "Bajar", emoji: "⬇️", speak: "Bajar" } },
      { a: { type: "text", value: "Lleno", emoji: "🧺", speak: "Lleno" }, b: { type: "text", value: "Vacío", emoji: "🫙", speak: "Vacío" } },
      { a: { type: "text", value: "Abierto", emoji: "📖", speak: "Abierto" }, b: { type: "text", value: "Cerrado", emoji: "📕", speak: "Cerrado" } },
      { a: { type: "text", value: "Dulce", emoji: "🍭", speak: "Dulce" }, b: { type: "text", value: "Salado", emoji: "🥨", speak: "Salado" } },
      { a: { type: "text", value: "Dormido", emoji: "😴", speak: "Dormido" }, b: { type: "text", value: "Despierto", emoji: "🤩", speak: "Despierto" } }
    ]
  },
  {
    id: "mate-mult-facil",
    title: "Matemáticas: Multiplicaciones Fáciles (2, 3 y 5) ✖️🌟",
    category: "Matemáticas",
    lang: "es-MX",
    pairs: [
      { a: { type: "text", value: "2 × 2", emoji: "✌️", speak: "2 por 2" }, b: { type: "text", value: "4", emoji: "⭐", speak: "4" } },
      { a: { type: "text", value: "2 × 3", emoji: "✌️", speak: "2 por 3" }, b: { type: "text", value: "6", emoji: "⭐", speak: "6" } },
      { a: { type: "text", value: "2 × 4", emoji: "✌️", speak: "2 por 4" }, b: { type: "text", value: "8", emoji: "⭐", speak: "8" } },
      { a: { type: "text", value: "2 × 7", emoji: "✌️", speak: "2 por 7" }, b: { type: "text", value: "14", emoji: "⭐", speak: "14" } },
      { a: { type: "text", value: "2 × 8", emoji: "✌️", speak: "2 por 8" }, b: { type: "text", value: "16", emoji: "⭐", speak: "16" } },
      { a: { type: "text", value: "3 × 3", emoji: "☘️", speak: "3 por 3" }, b: { type: "text", value: "9", emoji: "⭐", speak: "9" } },
      { a: { type: "text", value: "3 × 4", emoji: "☘️", speak: "3 por 4" }, b: { type: "text", value: "12", emoji: "⭐", speak: "12" } },
      { a: { type: "text", value: "3 × 6", emoji: "☘️", speak: "3 por 6" }, b: { type: "text", value: "18", emoji: "⭐", speak: "18" } },
      { a: { type: "text", value: "3 × 7", emoji: "☘️", speak: "3 por 7" }, b: { type: "text", value: "21", emoji: "⭐", speak: "21" } },
      { a: { type: "text", value: "5 × 2", emoji: "🖐️", speak: "5 por 2" }, b: { type: "text", value: "10", emoji: "⭐", speak: "10" } },
      { a: { type: "text", value: "5 × 3", emoji: "🖐️", speak: "5 por 3" }, b: { type: "text", value: "15", emoji: "⭐", speak: "15" } },
      { a: { type: "text", value: "5 × 4", emoji: "🖐️", speak: "5 por 4" }, b: { type: "text", value: "20", emoji: "⭐", speak: "20" } },
      { a: { type: "text", value: "5 × 5", emoji: "🖐️", speak: "5 por 5" }, b: { type: "text", value: "25", emoji: "⭐", speak: "25" } },
      { a: { type: "text", value: "5 × 6", emoji: "🖐️", speak: "5 por 6" }, b: { type: "text", value: "30", emoji: "⭐", speak: "30" } }
    ]
  },
  {
    id: "mate-mult-dificil",
    title: "Matemáticas: Multiplicaciones Reto (4, 6, 7, 8 y 9) 🚀🔥",
    category: "Matemáticas",
    lang: "es-MX",
    pairs: [
      { a: { type: "text", value: "4 × 4", emoji: "🍀", speak: "4 por 4" }, b: { type: "text", value: "16", emoji: "🏆", speak: "16" } },
      { a: { type: "text", value: "4 × 7", emoji: "🍀", speak: "4 por 7" }, b: { type: "text", value: "28", emoji: "🏆", speak: "28" } },
      { a: { type: "text", value: "4 × 8", emoji: "🍀", speak: "4 por 8" }, b: { type: "text", value: "32", emoji: "🏆", speak: "32" } },
      { a: { type: "text", value: "6 × 6", emoji: "🎲", speak: "6 por 6" }, b: { type: "text", value: "36", emoji: "🏆", speak: "36" } },
      { a: { type: "text", value: "6 × 7", emoji: "🎲", speak: "6 por 7" }, b: { type: "text", value: "42", emoji: "🏆", speak: "42" } },
      { a: { type: "text", value: "6 × 8", emoji: "🎲", speak: "6 por 8" }, b: { type: "text", value: "48", emoji: "🏆", speak: "48" } },
      { a: { type: "text", value: "7 × 7", emoji: "🌈", speak: "7 por 7" }, b: { type: "text", value: "49", emoji: "🏆", speak: "49" } },
      { a: { type: "text", value: "7 × 8", emoji: "🌈", speak: "7 por 8" }, b: { type: "text", value: "56", emoji: "🏆", speak: "56" } },
      { a: { type: "text", value: "7 × 9", emoji: "🌈", speak: "7 por 9" }, b: { type: "text", value: "63", emoji: "🏆", speak: "63" } },
      { a: { type: "text", value: "8 × 8", emoji: "🐙", speak: "8 por 8" }, b: { type: "text", value: "64", emoji: "🏆", speak: "64" } },
      { a: { type: "text", value: "8 × 9", emoji: "🐙", speak: "8 por 9" }, b: { type: "text", value: "72", emoji: "🏆", speak: "72" } },
      { a: { type: "text", value: "9 × 9", emoji: "👑", speak: "9 por 9" }, b: { type: "text", value: "81", emoji: "🏆", speak: "81" } }
    ]
  }

];
