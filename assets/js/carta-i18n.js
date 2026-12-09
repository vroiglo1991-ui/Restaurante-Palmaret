/* ══════════════════════════════════════════════════════
   carta-i18n.js — Traducción integral ES / EN / VA
   Sincronizada con localStorage ('palmaretLang') entre
   index.html y carta.html.
══════════════════════════════════════════════════════ */

(function () {
  const CARTA_I18N = {
    es: {
      pageTitle: 'Carta y Menús de Navidad | Restaurante El Palmaret (Carpesa, Valencia)',
      backHome: '← Inicio',
      navEvents: 'Eventos',
      btnReserve: 'Reservar',
      backAll: '← Todas las categorías',
      mobileEyebrow: 'Restaurante El Palmaret · Carpesa',
      mobileTitle: 'Nuestra Carta',
      pdfDownload: 'Descargar carta en PDF',
      floatingReview: 'Valora tu experiencia',
      allergenPrefix: 'Alérgenos',
      onRequest: '· Por encargo',

      categories: {
        navidad: 'Menús de Navidad',
        entrantes: 'Entrantes y Ensaladas',
        arroces: 'Arroces y Fideuà',
        brasas: 'Brasas y Pescados',
        postres: 'Postres',
        menus: 'Fin de Semana y Niños',
        bocadillos: 'Bocadillos',
        alergenos: 'Alérgenos'
      },
      mobileLabels: {
        navidad: 'Menús de Navidad',
        entrantes: 'Entrantes y Ensaladas',
        arroces: 'Arroces y Fideuà',
        brasas: 'Carnes a la Brasa y Pescados',
        postres: 'Postres',
        menus: 'Menú Fin de Semana y Niños',
        bocadillos: 'Bocadillos y Almuerzos',
        alergenos: 'Información Alérgenos'
      },

      // Panel Navidad
      xmasEyebrow: 'Especial Fiestas · Empresas, Familias y Grupos',
      xmasTitle: 'Menús de <em>Navidad</em>',
      xmasSub: 'Abierto a todo el público en Carpesa (Valencia). Selecciona la propuesta que mejor encaje con tu mesa.',
      xmasTabs: ['Menú de Navidad', 'Opción Vegetariana', 'Menú Infantil'],
      xmasWaBtn: 'Reservar por WhatsApp',
      xmasOnlineBtn: 'Reserva online',
      xmasOr: 'o',
      xmasClassic: {
        title: 'Menú de Navidad',
        sub: 'Propuesta clásica · El Palmaret',
        h1: 'Entrantes a compartir',
        c1: ['Surtido de ibéricos con pan y tomate', 'Ensalada templada de cogollos de Tudela a la brasa con ventresca, piparras, tomate y cebolla roja'],
        h2: 'Entrantes individuales',
        sub2: 'Trío de aperitivos del Chef con:',
        c2: ['Crujiente de gambón con albahaca', 'Croquetón', 'Zamburiñas a la brasa'],
        h3: 'Principal',
        c3: ['Caldereta de arroz meloso de bogavante', 'Entrecot de vaca madurado'],
        h4: 'Postre',
        c4: ['Torrija de horchata', 'Tarta de queso', 'Brownie con bola de helado'],
        drink: 'Con bebida y café incluidos durante la comida: <strong>59€</strong>'
      },
      xmasVeg: {
        title: 'Menú de Navidad',
        sub: 'Opción vegetariana',
        h1: 'Entrantes a compartir',
        c1: ['Hummus casero con frutos secos', 'Ensalada templada de cogollos de Tudela a la brasa con piparras, tomate y cebolla roja'],
        h2: 'Entrantes individuales',
        sub2: 'Trío de aperitivos del Chef con:',
        c2: ['Crujiente de queso brie', 'Croquetón de boletus', 'Alcachofa con aceite de trufa'],
        h3: 'Principal',
        c3: ['Arroz meloso de setas variadas'],
        h4: 'Postre',
        c4: ['Torrija de horchata', 'Tarta de queso', 'Brownie con bola de helado'],
        drink: 'Con bebida y café incluidos durante la comida: <strong>59€</strong>'
      },
      xmasKids: {
        title: 'Menú de Navidad',
        sub: 'Infantil',
        h1: 'Entrantes a compartir',
        c1: ['Surtido de ibéricos con pan y tomate', 'Tiras de pollo', 'Patatas'],
        h2: 'Principal',
        c2: ['Arroz meloso de marisco', 'Contramuslo de pollo a la brasa'],
        h3: 'Postre',
        c3: ['Brownie con bola de helado'],
        drink: 'Con bebida incluida durante la comida: <strong>25€</strong>'
      },

      // Panel Entrantes y Ensaladas
      entEyebrow: 'Carta · Restaurante El Palmaret',
      entTitle: 'Entrantes <em>y Ensaladas</em>',
      entSub: 'Producto de la huerta valenciana y tapeo pensado para compartir en el centro de la mesa.',
      entGroup1: 'Ensaladas',
      entGroup1Note: 'Frescura y huerta',
      entGroup2: 'Entrantes',
      entGroup2Note: 'Para compartir',
      salads: [
        { name: 'Ensalada de burrata, rúcula, tomate confitado, AOVE y sal negra' },
        { name: 'Ensalada de tomate valenciano, cebolla roja, ventresca y piparras' },
        { name: 'Ensalada César' }
      ],
      starters: [
        { name: 'Tabla de jamón ibérico y queso' },
        { name: 'Tabla de surtidos ibéricos' },
        { name: 'Ensaladilla “El Palmaret”' },
        { name: 'Tosta de tomate natural con anchoa del Cantábrico' },
        { name: 'Mini burger de figatell' },
        { name: 'Patatas bravas “El Palmaret”' },
        { name: 'Flor de alcachofa con sal de jamón y aceite de trufa' },
        { name: 'Tiras de pollo' },
        { name: 'Sepia con mayonesa de cebollino y Martini blanco' },
        { name: 'Esgarrat' },
        { name: 'Mix de croquetas' },
        { name: 'Pulpo sobre parmentier y aceite trufado' }
      ],

      // Panel Arroces
      arrEyebrow: 'Fuego y tradición valenciana',
      arrTitle: 'Arroces <em>y Fideuà</em>',
      arrSub: 'Precio por ración · Mínimo 2 personas. Te recomendamos reservar con antelación los arroces por encargo.',
      rices: [
        { name: 'Paella Valenciana', encargo: true },
        { name: 'Arroz del Señoret' },
        { name: 'Arroz Negro' },
        { name: 'Arroz de Marisco' },
        { name: 'Arroz de Bogavante', encargo: true },
        { name: 'Arroz de Carabineros', encargo: true },
        { name: 'Arroz de Verdura' },
        { name: 'Fideuà de Marisco' },
        { name: 'Fideuà de Marisco Negra' }
      ],

      // Panel Brasas y Pescados
      braEyebrow: 'Fuego vivo y plancha',
      braTitle: 'Brasas <em>y Pescados</em>',
      braSub: 'Cortes seleccionados a la brasa y pescados a la plancha con verduras de temporada.',
      braGroup1: 'Carnes a la Brasa',
      braGroup2: 'Pescados',
      meats: [
        { name: 'Contramuslo con patatas fritas y pimientos del Padrón' },
        { name: 'Entrecot de lomo alto de vaca madurada', desc: 'Con patatas fritas y pimientos del Padrón' },
        { name: 'Chuletón de vaca frisona gallega (1 kg)', encargo: true, desc: 'Con patatas fritas y pimientos del Padrón' },
        { name: 'Chuletas de cordero', desc: 'Con patatas fritas y pimientos del Padrón' },
        { name: 'Hamburguesa de Black Angus', desc: 'Con queso de cabra, cebolla pochada y mermelada de tomate' }
      ],
      fish: [
        { name: 'Bacalao a la plancha con verduras' },
        { name: 'Salmón a la plancha con verduras' }
      ],

      // Panel Postres
      posEyebrow: 'Final artesano',
      posTitle: 'Postres <em>caseros</em>',
      desserts: [
        { name: 'Tarta de queso con mermelada de arándanos' },
        { name: 'Torrija con helado de vainilla' },
        { name: 'Brownie con helado de vainilla' }
      ],

      // Panel Fin de semana y Niños
      menEyebrow: 'Propuestas cerradas',
      menTitle: 'Fin de Semana <em>y Niños</em>',
      weekend: {
        title: 'Menú Fin de Semana',
        meta: 'Mínimo 2 personas',
        h1: 'Entrantes (3 a elegir)',
        c1: ['Ensaladilla “El Palmaret”', 'Patatas bravas “El Palmaret”', 'Ensalada de tomate valenciano', 'Flor de alcachofa con virutas de jamón', 'Variado de croquetas'],
        h2: 'Paella o Arroz (a elegir)',
        c2: ['Paella Valenciana <em>(por encargo)</em>', 'Arroz del Señoret', 'Arroz Negro', 'Fideuà de Marisco', 'Arroz de Marisco'],
        h3: 'Postre variado',
        c3: ['Macedonia y tarta de queso'],
        note: 'Por persona · Bebida no incluida'
      },
      kidsMenu: {
        title: 'Menú para Niños',
        meta: 'Plato principal a elegir',
        h1: 'Opciones',
        c1: ['Hamburguesa con patatas', 'Ensalada César con patatas', 'Sándwich mixto con patatas', 'Fingers de pollo con patatas'],
        note: 'Por niño'
      },

      // Panel Bocadillos
      bocEyebrow: 'Desayunos & L\'Esmorzaret',
      bocTitle: 'Nuestros <em>Bocadillos</em>',
      bocSub: 'El auténtico almuerzo valenciano cada mañana desde las 8:00h.',
      sandwiches: [
        { name: 'Chivito', desc: 'Lomo, bacon, huevo, lechuga, tomate, mayonesa y queso' },
        { name: 'Brascada', desc: 'Ternera, jamón y cebolla pochada' },
        { name: 'Almusafes', desc: 'Sobrasada, cebolla pochada y queso' },
        { name: 'Potro', desc: 'Carne de potro, ajos tiernos y patatas' },
        { name: 'Tortilla con pimiento verde y longanizas' },
        { name: 'Tortilla de patata trufada' },
        { name: 'Tortilla de patata' },
        { name: 'Palmaret', desc: 'Contramuslo de pollo, patatas, bacon y salsa Palmaret' }
      ],

      // Panel Alérgenos
      algEyebrow: 'Información alimentaria',
      algTitle: 'Tabla de <em>Alérgenos</em>',
      algSub: 'En cada plato de nuestra carta encontrarás los números correspondientes a estos alérgenos. Ante cualquier alergia o intolerancia, avisa a nuestro equipo de sala.',
      algNote: 'Disponemos de información detallada de todos los ingredientes y trazas en cocina. Pregunta a tu camarero si necesitas adaptar algún plato.',
      allergens: {
        1: 'Gluten', 2: 'Crustáceos', 3: 'Huevos', 4: 'Pescado',
        5: 'Cacahuetes', 6: 'Soja', 7: 'Lácteos', 8: 'Frutos de cáscara',
        9: 'Apio', 10: 'Mostaza', 11: 'Sésamo', 12: 'Altramuces',
        13: 'Moluscos', 14: 'Sulfitos'
      }
    },

    en: {
      pageTitle: 'Menu & Christmas Menus | El Palmaret Restaurant (Carpesa, Valencia)',
      backHome: '← Home',
      navEvents: 'Events',
      btnReserve: 'Book',
      backAll: '← All categories',
      mobileEyebrow: 'El Palmaret Restaurant · Carpesa',
      mobileTitle: 'Our Menu',
      pdfDownload: 'Download PDF menu',
      floatingReview: 'Rate your experience',
      allergenPrefix: 'Allergens',
      onRequest: '· To order',

      categories: {
        navidad: 'Christmas Menus',
        entrantes: 'Starters & Salads',
        arroces: 'Rice & Fideuà',
        brasas: 'Grill & Fish',
        postres: 'Desserts',
        menus: 'Weekend & Kids',
        bocadillos: 'Sandwiches',
        alergenos: 'Allergens'
      },
      mobileLabels: {
        navidad: 'Christmas Menus',
        entrantes: 'Starters & Salads',
        arroces: 'Rice Dishes & Fideuà',
        brasas: 'Charcoal Grill & Fish',
        postres: 'Desserts',
        menus: 'Weekend & Kids Menus',
        bocadillos: 'Sandwiches & Brunch',
        alergenos: 'Allergen Information'
      },

      xmasEyebrow: 'Festive Season · Companies, Families & Groups',
      xmasTitle: 'Christmas <em>Menus</em>',
      xmasSub: 'Open to the general public in Carpesa (Valencia). Choose the festive menu that best fits your table.',
      xmasTabs: ['Christmas Menu', 'Vegetarian Option', 'Kids Menu'],
      xmasWaBtn: 'Book via WhatsApp',
      xmasOnlineBtn: 'Book online',
      xmasOr: 'or',
      xmasClassic: {
        title: 'Christmas Menu',
        sub: 'Classic selection · El Palmaret',
        h1: 'Starters to share',
        c1: ['Assorted Iberian cured meats with bread and tomato', 'Warm grilled Tudela lettuce hearts salad with tuna belly, pickled peppers, tomato and red onion'],
        h2: 'Individual starters',
        sub2: 'Chef\'s appetizer trio:',
        c2: ['Crispy king prawn with basil', 'Gourmet croquette', 'Chargrilled queen scallops'],
        h3: 'Main course',
        c3: ['Creamy lobster rice pot (caldereta)', 'Dry-aged beef entrecôte'],
        h4: 'Dessert',
        c4: ['Horchata French toast (torrija)', 'Cheesecake', 'Brownie with a scoop of ice cream'],
        drink: 'With drinks and coffee included during the meal: <strong>59€</strong>'
      },
      xmasVeg: {
        title: 'Christmas Menu',
        sub: 'Vegetarian option',
        h1: 'Starters to share',
        c1: ['Homemade hummus with nuts', 'Warm grilled Tudela lettuce hearts salad with pickled peppers, tomato and red onion'],
        h2: 'Individual starters',
        sub2: 'Chef\'s appetizer trio:',
        c2: ['Crispy Brie cheese', 'Wild porcini croquette', 'Artichoke with truffle oil'],
        h3: 'Main course',
        c3: ['Creamy mixed wild mushroom rice'],
        h4: 'Dessert',
        c4: ['Horchata French toast (torrija)', 'Cheesecake', 'Brownie with a scoop of ice cream'],
        drink: 'With drinks and coffee included during the meal: <strong>59€</strong>'
      },
      xmasKids: {
        title: 'Christmas Menu',
        sub: 'Kids',
        h1: 'Starters to share',
        c1: ['Assorted Iberian cured meats with bread and tomato', 'Chicken strips', 'French fries'],
        h2: 'Main course',
        c2: ['Creamy seafood rice', 'Chargrilled chicken thigh'],
        h3: 'Dessert',
        c3: ['Brownie with a scoop of ice cream'],
        drink: 'With drinks included during the meal: <strong>25€</strong>'
      },

      entEyebrow: 'Menu · El Palmaret Restaurant',
      entTitle: 'Starters <em>&amp; Salads</em>',
      entSub: 'Local Valencian orchard produce and signature tapas crafted to share at the center of the table.',
      entGroup1: 'Salads',
      entGroup1Note: 'Fresh & local orchard',
      entGroup2: 'Starters',
      entGroup2Note: 'To share',
      salads: [
        { name: 'Burrata salad with arugula, confit tomato, extra virgin olive oil and black salt' },
        { name: 'Valencian tomato salad with red onion, tuna belly and pickled guindilla peppers' },
        { name: 'Caesar salad' }
      ],
      starters: [
        { name: 'Iberian ham and cheese board' },
        { name: 'Assorted Iberian cured meats board' },
        { name: '“El Palmaret” Russian potato salad' },
        { name: 'Fresh tomato toast with Cantabrian anchovy' },
        { name: 'Valencian figatell mini burger' },
        { name: '“El Palmaret” patatas bravas' },
        { name: 'Artichoke flower with cured ham salt and truffle oil' },
        { name: 'Crispy chicken strips' },
        { name: 'Grilled cuttlefish with chive mayonnaise and white Martini' },
        { name: 'Traditional Valencian esgarrat (roasted red pepper & salted cod)' },
        { name: 'Assorted homemade croquettes' },
        { name: 'Octopus over creamy parmentier with truffle oil' }
      ],

      arrEyebrow: 'Fire & Valencian tradition',
      arrTitle: 'Rice Dishes <em>&amp; Fideuà</em>',
      arrSub: 'Price per serving · Minimum 2 people. We recommend ordering special rice dishes in advance.',
      rices: [
        { name: 'Traditional Valencian Paella', encargo: true },
        { name: 'Señoret Rice (peeled seafood)' },
        { name: 'Black Squid-Ink Rice' },
        { name: 'Seafood Rice' },
        { name: 'Lobster Rice', encargo: true },
        { name: 'Scarlet Prawn Rice', encargo: true },
        { name: 'Garden Vegetable Rice' },
        { name: 'Seafood Fideuà' },
        { name: 'Black Seafood Fideuà' }
      ],

      braEyebrow: 'Open flame & griddle',
      braTitle: 'Grill <em>&amp; Fish</em>',
      braSub: 'Selected cuts cooked over charcoal and grilled fish served with seasonal vegetables.',
      braGroup1: 'Charcoal-Grilled Meats',
      braGroup2: 'Fish',
      meats: [
        { name: 'Grilled chicken thigh with French fries and Padrón peppers' },
        { name: 'Dry-aged beef ribeye entrecôte', desc: 'With French fries and Padrón peppers' },
        { name: 'Galician Friesian beef T-bone steak (1 kg)', encargo: true, desc: 'With French fries and Padrón peppers' },
        { name: 'Grilled lamb chops', desc: 'With French fries and Padrón peppers' },
        { name: 'Black Angus burger', desc: 'With goat cheese, caramelized onion and tomato jam' }
      ],
      fish: [
        { name: 'Grilled cod with seasonal vegetables' },
        { name: 'Grilled salmon with seasonal vegetables' }
      ],

      posEyebrow: 'Artisan finale',
      posTitle: 'Homemade <em>Desserts</em>',
      desserts: [
        { name: 'Cheesecake with blueberry jam' },
        { name: 'Caramelized French toast (torrija) with vanilla ice cream' },
        { name: 'Chocolate brownie with vanilla ice cream' }
      ],

      menEyebrow: 'Set menus',
      menTitle: 'Weekend <em>&amp; Kids</em>',
      weekend: {
        title: 'Weekend Menu',
        meta: 'Minimum 2 people',
        h1: 'Starters (3 to choose)',
        c1: ['“El Palmaret” Russian potato salad', '“El Palmaret” patatas bravas', 'Valencian tomato salad', 'Artichoke flower with cured ham shavings', 'Assorted homemade croquettes'],
        h2: 'Paella or Rice (to choose)',
        c2: ['Valencian Paella <em>(to order)</em>', 'Señoret Rice', 'Black Squid-Ink Rice', 'Seafood Fideuà', 'Seafood Rice'],
        h3: 'Assorted dessert',
        c3: ['Fresh fruit salad and cheesecake'],
        note: 'Per person · Drinks not included'
      },
      kidsMenu: {
        title: 'Kids Menu',
        meta: 'Main dish to choose',
        h1: 'Options',
        c1: ['Burger with French fries', 'Caesar salad with French fries', 'Ham & cheese toasted sandwich with fries', 'Chicken fingers with French fries'],
        note: 'Per child'
      },

      bocEyebrow: 'Breakfast & Valencian Esmorzaret',
      bocTitle: 'Our <em>Sandwiches</em>',
      bocSub: 'The authentic Valencian morning ritual every day from 8:00 AM.',
      sandwiches: [
        { name: 'Chivito', desc: 'Pork loin, bacon, egg, lettuce, tomato, mayonnaise and cheese' },
        { name: 'Brascada', desc: 'Veal steak, cured ham and caramelized onion' },
        { name: 'Almusafes', desc: 'Sobrasada spread, caramelized onion and melted cheese' },
        { name: 'Potro', desc: 'Colt tenderloin, young garlic shoots and potatoes' },
        { name: 'Omelette with green pepper and Valencian sausages' },
        { name: 'Truffled Spanish potato omelette' },
        { name: 'Classic Spanish potato omelette' },
        { name: 'Palmaret', desc: 'Grilled chicken thigh, potatoes, bacon and Palmaret sauce' }
      ],

      algEyebrow: 'Food safety information',
      algTitle: 'Allergen <em>Chart</em>',
      algSub: 'Each dish on our menu displays the numbers corresponding to these allergens. Please inform our staff of any allergy or intolerance.',
      algNote: 'Detailed ingredient and trace information is available in our kitchen. Ask your waiter if you need any dish adapted.',
      allergens: {
        1: 'Gluten', 2: 'Crustaceans', 3: 'Eggs', 4: 'Fish',
        5: 'Peanuts', 6: 'Soy', 7: 'Dairy', 8: 'Tree nuts',
        9: 'Celery', 10: 'Mustard', 11: 'Sesame', 12: 'Lupin',
        13: 'Molluscs', 14: 'Sulphites'
      }
    },

    va: {
      pageTitle: 'Carta i Menús de Nadal | Restaurant El Palmaret (Carpesa, València)',
      backHome: '← Inici',
      navEvents: 'Esdeveniments',
      btnReserve: 'Reservar',
      backAll: '← Totes les categories',
      mobileEyebrow: 'Restaurant El Palmaret · Carpesa',
      mobileTitle: 'La Nostra Carta',
      pdfDownload: 'Descarregar carta en PDF',
      floatingReview: 'Valora la teua experiència',
      allergenPrefix: 'Al·lèrgens',
      onRequest: '· Per encàrrec',

      categories: {
        navidad: 'Menús de Nadal',
        entrantes: 'Entrants i Amanides',
        arroces: 'Arrossos i Fideuà',
        brasas: 'Brases i Peixos',
        postres: 'Postres',
        menus: 'Cap de Setmana i Xiquets',
        bocadillos: 'Entrepans',
        alergenos: 'Al·lèrgens'
      },
      mobileLabels: {
        navidad: 'Menús de Nadal',
        entrantes: 'Entrants i Amanides',
        arroces: 'Arrossos i Fideuà',
        brasas: 'Carns a la Brasa i Peixos',
        postres: 'Postres',
        menus: 'Menú Cap de Setmana i Xiquets',
        bocadillos: 'Entrepans i Esmorzars',
        alergenos: 'Informació Al·lèrgens'
      },

      xmasEyebrow: 'Especial Festes · Empreses, Famílies i Grups',
      xmasTitle: 'Menús de <em>Nadal</em>',
      xmasSub: 'Obert a tot el públic a Carpesa (València). Tria la proposta que millor encaixe amb la teua taula.',
      xmasTabs: ['Menú de Nadal', 'Opció Vegetariana', 'Menú Infantil'],
      xmasWaBtn: 'Reservar per WhatsApp',
      xmasOnlineBtn: 'Reserva online',
      xmasOr: 'o',
      xmasClassic: {
        title: 'Menú de Nadal',
        sub: 'Proposta clàssica · El Palmaret',
        h1: 'Entrants a compartir',
        c1: ['Assortit d\'ibèrics amb pa i tomata', 'Amanida tèbia de cabdells de Tudela a la brasa amb ventresca, piparres, tomata i ceba roja'],
        h2: 'Entrants individuals',
        sub2: 'Trio d\'aperitius del Xef amb:',
        c2: ['Cruixent de llagostí amb alfàbega', 'Croquetó', 'Zamburinyes a la brasa'],
        h3: 'Principal',
        c3: ['Caldereta d\'arròs melós de llamàntol', 'Entrecot de vaca madurat'],
        h4: 'Postre',
        c4: ['Torrija d\'orxata', 'Pastís de formatge', 'Brownie amb bola de gelat'],
        drink: 'Amb beguda i café inclosos durant el dinar: <strong>59€</strong>'
      },
      xmasVeg: {
        title: 'Menú de Nadal',
        sub: 'Opció vegetariana',
        h1: 'Entrants a compartir',
        c1: ['Hummus casolà amb fruits secs', 'Amanida tèbia de cabdells de Tudela a la brasa amb piparres, tomata i ceba roja'],
        h2: 'Entrants individuals',
        sub2: 'Trio d\'aperitius del Xef amb:',
        c2: ['Cruixent de formatge brie', 'Croquetó de boletus', 'Carxofa amb oli de tòfona'],
        h3: 'Principal',
        c3: ['Arròs melós de bolets variats'],
        h4: 'Postre',
        c4: ['Torrija d\'orxata', 'Pastís de formatge', 'Brownie amb bola de gelat'],
        drink: 'Amb beguda i café inclosos durant el dinar: <strong>59€</strong>'
      },
      xmasKids: {
        title: 'Menú de Nadal',
        sub: 'Infantil',
        h1: 'Entrants a compartir',
        c1: ['Assortit d\'ibèrics amb pa i tomata', 'Tires de pollastre', 'Creïlles fregides'],
        h2: 'Principal',
        c2: ['Arròs melós de marisc', 'Contramuslo de pollastre a la brasa'],
        h3: 'Postre',
        c3: ['Brownie amb bola de gelat'],
        drink: 'Amb beguda inclosa durant el dinar: <strong>25€</strong>'
      },

      entEyebrow: 'Carta · Restaurant El Palmaret',
      entTitle: 'Entrants <em>i Amanides</em>',
      entSub: 'Producte de l\'horta valenciana i tapeig pensat per a compartir al centre de la taula.',
      entGroup1: 'Amanides',
      entGroup1Note: 'Frescor i horta',
      entGroup2: 'Entrants',
      entGroup2Note: 'Per a compartir',
      salads: [
        { name: 'Amanida de burrata, ruca, tomata confitada, AOVE i sal negra' },
        { name: 'Amanida de tomata valenciana, ceba roja, ventresca i piparres' },
        { name: 'Amanida Cèsar' }
      ],
      starters: [
        { name: 'Taula de pernil ibèric i formatge' },
        { name: 'Taula d\'assortits ibèrics' },
        { name: 'Ensaladilla “El Palmaret”' },
        { name: 'Torrada de tomata natural amb anxova del Cantàbric' },
        { name: 'Mini burger de figatell' },
        { name: 'Creïlles braves “El Palmaret”' },
        { name: 'Flor de carxofa amb sal de pernil i oli de tòfona' },
        { name: 'Tires de pollastre' },
        { name: 'Sípia amb maionesa de cibulet i Martini blanc' },
        { name: 'Esgarrat' },
        { name: 'Mix de croquetes' },
        { name: 'Polp sobre parmentier i oli trufat' }
      ],

      arrEyebrow: 'Foc i tradició valenciana',
      arrTitle: 'Arrossos <em>i Fideuà</em>',
      arrSub: 'Preu per ració · Mínim 2 persones. Et recomanem reservar amb antelació els arrossos per encàrrec.',
      rices: [
        { name: 'Paella Valenciana', encargo: true },
        { name: 'Arròs del Senyoret' },
        { name: 'Arròs Negre' },
        { name: 'Arròs de Marisc' },
        { name: 'Arròs de Llamàntol', encargo: true },
        { name: 'Arròs de Carrabiners', encargo: true },
        { name: 'Arròs de Verdura' },
        { name: 'Fideuà de Marisc' },
        { name: 'Fideuà de Marisc Negra' }
      ],

      braEyebrow: 'Foc viu i planxa',
      braTitle: 'Brases <em>i Peixos</em>',
      braSub: 'Talls seleccionats a la brasa i peixos a la planxa amb verdures de temporada.',
      braGroup1: 'Carns a la Brasa',
      braGroup2: 'Peixos',
      meats: [
        { name: 'Contramuslo amb creïlles fregides i pimentons del Padró' },
        { name: 'Entrecot de llom alt de vaca madurada', desc: 'Amb creïlles fregides i pimentons del Padró' },
        { name: 'Txuleton de vaca frisona gallega (1 kg)', encargo: true, desc: 'Amb creïlles fregides i pimentons del Padró' },
        { name: 'Costelles de corder', desc: 'Amb creïlles fregides i pimentons del Padró' },
        { name: 'Hamburguesa de Black Angus', desc: 'Amb formatge de cabra, ceba potxada i melmelada de tomata' }
      ],
      fish: [
        { name: 'Bacallà a la planxa amb verdures' },
        { name: 'Salmó a la planxa amb verdures' }
      ],

      posEyebrow: 'Final artesà',
      posTitle: 'Postres <em>casolans</em>',
      desserts: [
        { name: 'Pastís de formatge amb melmelada de nabius' },
        { name: 'Torrija amb gelat de vainilla' },
        { name: 'Brownie amb gelat de vainilla' }
      ],

      menEyebrow: 'Propostes tancades',
      menTitle: 'Cap de Setmana <em>i Xiquets</em>',
      weekend: {
        title: 'Menú Cap de Setmana',
        meta: 'Mínim 2 persones',
        h1: 'Entrants (3 a triar)',
        c1: ['Ensaladilla “El Palmaret”', 'Creïlles braves “El Palmaret”', 'Amanida de tomata valenciana', 'Flor de carxofa amb encenalls de pernil', 'Variat de croquetes'],
        h2: 'Paella o Arròs (a triar)',
        c2: ['Paella Valenciana <em>(per encàrrec)</em>', 'Arròs del Senyoret', 'Arròs Negre', 'Fideuà de Marisc', 'Arròs de Marisc'],
        h3: 'Postre variat',
        c3: ['Macedònia i pastís de formatge'],
        note: 'Per persona · Beguda no inclosa'
      },
      kidsMenu: {
        title: 'Menú per a Xiquets',
        meta: 'Plat principal a triar',
        h1: 'Opcions',
        c1: ['Hamburguesa amb creïlles', 'Amanida Cèsar amb creïlles', 'Sàndvitx mixt amb creïlles', 'Fingers de pollastre amb creïlles'],
        note: 'Per xiquet'
      },

      bocEyebrow: 'Desdejunis & L\'Esmorzaret',
      bocTitle: 'Els Nostres <em>Entrepans</em>',
      bocSub: 'L\'autèntic esmorzar valencià cada matí des de les 8:00h.',
      sandwiches: [
        { name: 'Chivito', desc: 'Llom, bacó, ou, encisam, tomata, maionesa i formatge' },
        { name: 'Brascada', desc: 'Vedella, pernil i ceba potxada' },
        { name: 'Almusafes', desc: 'Sobrassada, ceba potxada i formatge' },
        { name: 'Poltre', desc: 'Carn de poltre, alls tendres i creïlles' },
        { name: 'Truita amb pimentó verd i llonganisses' },
        { name: 'Truita de creïlla trufada' },
        { name: 'Truita de creïlla' },
        { name: 'Palmaret', desc: 'Contramuslo de pollastre, creïlles, bacó i salsa Palmaret' }
      ],

      algEyebrow: 'Informació alimentària',
      algTitle: 'Taula <em>d\'Al·lèrgens</em>',
      algSub: 'En cada plat de la nostra carta trobaràs els números corresponents a estos al·lèrgens. Davant qualsevol al·lèrgia o intolerància, avisa el nostre equip de sala.',
      algNote: 'Disposem d\'informació detallada de tots els ingredients i traces en cuina. Pregunta al teu cambrer si necessites adaptar algun plat.',
      allergens: {
        1: 'Gluten', 2: 'Crustacis', 3: 'Ous', 4: 'Peix',
        5: 'Cacauets', 6: 'Soja', 7: 'Làctics', 8: 'Fruits de clòtxina / closca',
        9: 'Api', 10: 'Mostassa', 11: 'Sèsam', 12: 'Tramussos',
        13: 'Mol·luscs', 14: 'Sulfits'
      }
    }
  };

  // Corregir literal exacto de "Frutos de cáscara" en valenciano
  CARTA_I18N.va.allergens[8] = 'Fruits de closca';

  function setText(sel, val, html = false) {
    const el = document.querySelector(sel);
    if (!el || val == null) return;
    if (html) el.innerHTML = val;
    else el.textContent = val;
  }

  function updateDishList(listEl, items, onRequestText) {
    if (!listEl || !items) return;
    const rows = listEl.querySelectorAll('.cb-dish');
    rows.forEach((row, idx) => {
      const item = items[idx];
      if (!item) return;
      const nameEl = row.querySelector('.cb-dish-name');
      if (nameEl) {
        const algBtn = nameEl.querySelector('.cb-dish-alg');
        const encargoSpan = nameEl.querySelector('.cb-dish-encargo');
        nameEl.textContent = item.name + ' ';
        if (item.encargo && encargoSpan) {
          encargoSpan.textContent = onRequestText;
          nameEl.appendChild(encargoSpan);
          nameEl.appendChild(document.createTextNode(' '));
        }
        if (algBtn) nameEl.appendChild(algBtn);
      }
      const descEl = row.querySelector('.cb-dish-desc');
      if (descEl && item.desc) descEl.textContent = item.desc;
    });
  }

  function updateXmasSheet(panelSel, data, orText, waText, onlineText) {
    const panel = document.querySelector(panelSel);
    if (!panel || !data) return;
    const title = panel.querySelector('.xmas-sheet-title');
    const sub = panel.querySelector('.xmas-sheet-sub');
    if (title) title.textContent = data.title;
    if (sub) sub.textContent = data.sub;

    const courses = panel.querySelectorAll('.xmas-course');
    const blocks = [
      { h: data.h1, c: data.c1 },
      { h: data.h2, sub: data.sub2, c: data.c2 },
      { h: data.h3, c: data.c3 },
      { h: data.h4, c: data.c4 }
    ].filter(b => b.h);

    courses.forEach((courseEl, i) => {
      const b = blocks[i];
      if (!b) return;
      const h4 = courseEl.querySelector('h4');
      if (h4) h4.textContent = b.h;
      const subnote = courseEl.querySelector('.xmas-subnote');
      if (subnote && b.sub) subnote.textContent = b.sub;
      const ps = Array.from(courseEl.querySelectorAll('p')).filter(p => !p.classList.contains('xmas-subnote'));
      ps.forEach((p, idx) => {
        if (b.c && b.c[idx] != null) p.textContent = b.c[idx];
      });
      const orSpan = courseEl.querySelector('.xmas-or');
      if (orSpan) orSpan.textContent = orText;
    });

    const drinkEl = panel.querySelector('.xmas-price-drink');
    if (drinkEl && data.drink) drinkEl.innerHTML = data.drink;
    const waBtn = panel.querySelector('.xmas-wa-btn');
    if (waBtn) waBtn.textContent = waText;
    const secBtn = panel.querySelector('.xmas-sec-btn');
    if (secBtn) secBtn.textContent = onlineText;
  }

  window.applyCartaLanguage = function applyCartaLanguage(lang) {
    const dict = CARTA_I18N[lang] || CARTA_I18N.es;
    const validLang = CARTA_I18N[lang] ? lang : 'es';
    localStorage.setItem('palmaretLang', validLang);
    document.documentElement.lang = validLang === 'va' ? 'ca' : validLang;
    document.title = dict.pageTitle;
    window.__PALMARET_ALLERGENS__ = dict.allergens;
    window.__PALMARET_ALLERGEN_PREFIX__ = dict.allergenPrefix;
    window.__PALMARET_CAT_LABELS__ = dict.categories;

    // Botones idioma
    document.querySelectorAll('.cb-lang-btn').forEach(btn => {
      const active = btn.dataset.lang === validLang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    // Header & móvil
    setText('#cbLinkHome', dict.backHome);
    setText('#cbLinkEvents', dict.navEvents);
    setText('.cb-btn-reservar', dict.btnReserve);
    setText('#smBackBtn', dict.backAll);
    setText('.sm-index-eyebrow', dict.mobileEyebrow);
    setText('.sm-index-title', dict.mobileTitle);

    // Filtros escritorio
    document.querySelectorAll('[data-filter]').forEach(btn => {
      const k = btn.dataset.filter;
      if (dict.categories[k]) btn.textContent = dict.categories[k];
    });

    // Filas índice móvil Sorsi e Morsi
    document.querySelectorAll('[data-mobile-open]').forEach(btn => {
      const k = btn.dataset.mobileOpen;
      const lbl = btn.querySelector('.sm-index-label');
      if (lbl && dict.mobileLabels[k]) lbl.textContent = dict.mobileLabels[k];
    });

    // Etiqueta actual barra retorno móvil
    const activePanel = document.querySelector('.cb-panel.active');
    const backCurrent = document.getElementById('smBackCurrent');
    if (activePanel && backCurrent) {
      const k = activePanel.dataset.panel;
      if (dict.categories[k]) backCurrent.textContent = dict.categories[k];
    }

    // Panel Navidad
    setText('#panel-navidad .cb-panel-eyebrow', dict.xmasEyebrow);
    setText('#panel-navidad .cb-panel-title', dict.xmasTitle, true);
    setText('#panel-navidad .cb-panel-sub', dict.xmasSub);
    const xmasPrices = ['48€', '48€', '22€'];
    document.querySelectorAll('#panel-navidad .xmas-tab').forEach((tab, i) => {
      if (dict.xmasTabs[i]) {
        tab.innerHTML = `${dict.xmasTabs[i]} <span class="xmas-tab-price">${xmasPrices[i]}</span>`;
      }
    });
    updateXmasSheet('[data-xmas-panel="clasico"]', dict.xmasClassic, dict.xmasOr, dict.xmasWaBtn, dict.xmasOnlineBtn);
    updateXmasSheet('[data-xmas-panel="vegetariano"]', dict.xmasVeg, dict.xmasOr, dict.xmasWaBtn, dict.xmasOnlineBtn);
    updateXmasSheet('[data-xmas-panel="infantil"]', dict.xmasKids, dict.xmasOr, dict.xmasWaBtn, dict.xmasOnlineBtn);

    // Panel Entrantes y Ensaladas
    setText('#panel-entrantes .cb-panel-eyebrow', dict.entEyebrow);
    setText('#panel-entrantes .cb-panel-title', dict.entTitle, true);
    setText('#panel-entrantes .cb-panel-sub', dict.entSub);
    const entGroups = document.querySelectorAll('#panel-entrantes .cb-group');
    if (entGroups[0]) {
      const spans = entGroups[0].querySelectorAll('.cb-group-title span');
      if (spans[0]) spans[0].textContent = dict.entGroup1;
      if (spans[1]) spans[1].textContent = dict.entGroup1Note;
      updateDishList(entGroups[0].querySelector('.cb-dish-list'), dict.salads, dict.onRequest);
    }
    if (entGroups[1]) {
      const spans = entGroups[1].querySelectorAll('.cb-group-title span');
      if (spans[0]) spans[0].textContent = dict.entGroup2;
      if (spans[1]) spans[1].textContent = dict.entGroup2Note;
      updateDishList(entGroups[1].querySelector('.cb-dish-list'), dict.starters, dict.onRequest);
    }

    // Panel Arroces
    setText('#panel-arroces .cb-panel-eyebrow', dict.arrEyebrow);
    setText('#panel-arroces .cb-panel-title', dict.arrTitle, true);
    setText('#panel-arroces .cb-panel-sub', dict.arrSub);
    updateDishList(document.querySelector('#panel-arroces .cb-dish-list'), dict.rices, dict.onRequest);

    // Panel Brasas y Pescados
    setText('#panel-brasas .cb-panel-eyebrow', dict.braEyebrow);
    setText('#panel-brasas .cb-panel-title', dict.braTitle, true);
    setText('#panel-brasas .cb-panel-sub', dict.braSub);
    const braGroups = document.querySelectorAll('#panel-brasas .cb-group');
    if (braGroups[0]) {
      const sp = braGroups[0].querySelector('.cb-group-title span');
      if (sp) sp.textContent = dict.braGroup1;
      updateDishList(braGroups[0].querySelector('.cb-dish-list'), dict.meats, dict.onRequest);
    }
    if (braGroups[1]) {
      const sp = braGroups[1].querySelector('.cb-group-title span');
      if (sp) sp.textContent = dict.braGroup2;
      updateDishList(braGroups[1].querySelector('.cb-dish-list'), dict.fish, dict.onRequest);
    }

    // Panel Postres
    setText('#panel-postres .cb-panel-eyebrow', dict.posEyebrow);
    setText('#panel-postres .cb-panel-title', dict.posTitle, true);
    updateDishList(document.querySelector('#panel-postres .cb-dish-list'), dict.desserts, dict.onRequest);

    // Panel Fin de Semana y Niños
    setText('#panel-menus .cb-panel-eyebrow', dict.menEyebrow);
    setText('#panel-menus .cb-panel-title', dict.menTitle, true);
    const tastings = document.querySelectorAll('#panel-menus .cb-tasting');
    if (tastings[0]) {
      const wk = dict.weekend;
      tastings[0].querySelector('.cb-tasting-title').textContent = wk.title;
      tastings[0].querySelector('.cb-tasting-meta').textContent = wk.meta;
      const crs = tastings[0].querySelectorAll('.cb-tasting-course');
      if (crs[0]) {
        crs[0].querySelector('h4').textContent = wk.h1;
        crs[0].querySelectorAll('p').forEach((p, i) => { if (wk.c1[i]) p.textContent = wk.c1[i]; });
      }
      if (crs[1]) {
        crs[1].querySelector('h4').textContent = wk.h2;
        crs[1].querySelectorAll('p').forEach((p, i) => { if (wk.c2[i]) p.innerHTML = wk.c2[i]; });
      }
      if (crs[2]) {
        crs[2].querySelector('h4').textContent = wk.h3;
        crs[2].querySelectorAll('p').forEach((p, i) => { if (wk.c3[i]) p.textContent = wk.c3[i]; });
      }
      const spNote = tastings[0].querySelector('.cb-tasting-price span');
      if (spNote) spNote.textContent = wk.note;
    }
    if (tastings[1]) {
      const kd = dict.kidsMenu;
      tastings[1].querySelector('.cb-tasting-title').textContent = kd.title;
      tastings[1].querySelector('.cb-tasting-meta').textContent = kd.meta;
      const cr = tastings[1].querySelector('.cb-tasting-course');
      if (cr) {
        cr.querySelector('h4').textContent = kd.h1;
        cr.querySelectorAll('p').forEach((p, i) => {
          if (kd.c1[i]) {
            const algBtn = p.querySelector('.cb-dish-alg');
            p.textContent = kd.c1[i] + ' ';
            if (algBtn) p.appendChild(algBtn);
          }
        });
      }
      const spNote = tastings[1].querySelector('.cb-tasting-price span');
      if (spNote) spNote.textContent = kd.note;
    }

    // Panel Bocadillos
    setText('#panel-bocadillos .cb-panel-eyebrow', dict.bocEyebrow);
    setText('#panel-bocadillos .cb-panel-title', dict.bocTitle, true);
    setText('#panel-bocadillos .cb-panel-sub', dict.bocSub);
    updateDishList(document.querySelector('#panel-bocadillos .cb-dish-list'), dict.sandwiches, dict.onRequest);

    // Panel Alérgenos
    setText('#panel-alergenos .cb-panel-eyebrow', dict.algEyebrow);
    setText('#panel-alergenos .cb-panel-title', dict.algTitle, true);
    setText('#panel-alergenos .cb-panel-sub', dict.algSub);
    setText('#panel-alergenos .cb-allergen-note', dict.algNote);
    document.querySelectorAll('#panel-alergenos .cb-allergens-list li').forEach((li, idx) => {
      const sp = li.querySelector('span');
      if (sp && dict.allergens[idx + 1]) sp.textContent = dict.allergens[idx + 1];
    });

    // Actualizar tooltips de alérgenos en cada plato
    document.querySelectorAll('[data-algs]').forEach(btn => {
      const nums = btn.dataset.algs.split(',').map(n => n.trim());
      const names = nums.map(n => `${n}. ${dict.allergens[n] || ''}`).join(' · ');
      btn.title = `${dict.allergenPrefix}: ${names}`;
    });

    // Pie PDF y botón flotante reseñas
    const pdfLink = document.querySelector('.cb-pdf-link');
    if (pdfLink) {
      const svg = pdfLink.querySelector('svg');
      pdfLink.textContent = ' ' + dict.pdfDownload;
      if (svg) pdfLink.prepend(svg);
    }
    setText('.floating-review-btn span', dict.floatingReview);
  };

  document.addEventListener('DOMContentLoaded', () => {
    const saved = localStorage.getItem('palmaretLang') || 'es';
    window.applyCartaLanguage(saved);

    document.querySelectorAll('.cb-lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        window.applyCartaLanguage(btn.dataset.lang);
      });
    });
  });
})();
