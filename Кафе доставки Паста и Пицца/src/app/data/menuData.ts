export type Category = "Паста" | "Пицца" | "Салаты" | "Напитки" | "Десерты";

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  tags: string[];
  popular?: boolean;
  isNew?: boolean;
}

export const menuItems: MenuItem[] = [
  // Паста
  {
    id: 1,
    name: "Карбонара",
    description: "Спагетти с беконом гуанчале, яичным желтком, сыром пекорино романо и свежемолотым перцем",
    price: 490,
    category: "Паста",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&h=400&fit=crop&auto=format",
    tags: [],
    popular: true,
  },
  {
    id: 2,
    name: "Болоньезе",
    description: "Паппарделле с классическим мясным соусом из говядины и свинины, томатов и красного вина",
    price: 520,
    category: "Паста",
    image: "https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?w=600&h=400&fit=crop&auto=format",
    tags: [],
    popular: true,
  },
  {
    id: 3,
    name: "Арабьята",
    description: "Пенне в остром томатном соусе с чесноком, оливковым маслом и пепперончино",
    price: 420,
    category: "Паста",
    image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&h=400&fit=crop&auto=format",
    tags: ["острое", "вегетарианское"],
  },
  {
    id: 4,
    name: "Примавера",
    description: "Фарфалле с сезонными овощами, базиликом и оливковым маслом первого отжима",
    price: 440,
    category: "Паста",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&h=400&fit=crop&auto=format",
    tags: ["вегетарианское"],
    isNew: true,
  },
  {
    id: 5,
    name: "Лингвини с морепродуктами",
    description: "Лингвини с мидиями, креветками и кальмарами в белом вине и чесноке",
    price: 690,
    category: "Паста",
    image: "https://images.unsplash.com/photo-1599021456807-25db0f974333?w=600&h=400&fit=crop&auto=format",
    tags: [],
    popular: true,
  },

  // Пицца
  {
    id: 6,
    name: "Маргарита",
    description: "Томатный соус, моцарелла фиор ди латте, свежий базилик, оливковое масло",
    price: 550,
    category: "Пицца",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&h=400&fit=crop&auto=format",
    tags: ["вегетарианское"],
    popular: true,
  },
  {
    id: 7,
    name: "Пепперони",
    description: "Томатный соус, моцарелла, острая колбаса пепперони, орегано",
    price: 620,
    category: "Пицца",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&h=400&fit=crop&auto=format",
    tags: ["острое"],
    popular: true,
  },
  {
    id: 8,
    name: "Четыре сыра",
    description: "Белый соус, моцарелла, горгонзола, пармезан, рикотта, грецкий орех",
    price: 680,
    category: "Пицца",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=400&fit=crop&auto=format",
    tags: ["вегетарианское"],
  },
  {
    id: 9,
    name: "Дьяволо",
    description: "Томатный соус, моцарелла, острая салями, пепперончино, маслины",
    price: 640,
    category: "Пицца",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop&auto=format",
    tags: ["острое"],
    isNew: true,
  },
  {
    id: 10,
    name: "Прошутто",
    description: "Томатный соус, моцарелла, пармская ветчина, руккола, пармезан, томаты черри",
    price: 710,
    category: "Пицца",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600&h=400&fit=crop&auto=format",
    tags: [],
    popular: true,
  },

  // Салаты
  {
    id: 11,
    name: "Капрезе",
    description: "Томаты, моцарелла буффало, свежий базилик, оливковое масло, бальзамический крем",
    price: 380,
    category: "Салаты",
    image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=600&h=400&fit=crop&auto=format",
    tags: ["вегетарианское"],
    popular: true,
  },
  {
    id: 12,
    name: "Нисуаз",
    description: "Тунец, оливки, яйцо, томаты, картофель, стручковая фасоль, анчоусы",
    price: 420,
    category: "Салаты",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&h=400&fit=crop&auto=format",
    tags: [],
  },
  {
    id: 13,
    name: "Руккола с пармезаном",
    description: "Руккола, черри, пармезан, кедровые орехи, оливковое масло, лимонный сок",
    price: 350,
    category: "Салаты",
    image: "https://images.unsplash.com/photo-1511994714008-b6d68a8b32a2?w=600&h=400&fit=crop&auto=format",
    tags: ["вегетарианское"],
    isNew: true,
  },

  // Напитки
  {
    id: 14,
    name: "Лимонад Сицилийский",
    description: "Свежевыжатый лимонный сок, сахарный сироп, газированная вода, мята",
    price: 220,
    category: "Напитки",
    image: "https://images.unsplash.com/photo-1523371054106-bbf80586c38c?w=600&h=400&fit=crop&auto=format",
    tags: ["вегетарианское"],
    popular: true,
  },
  {
    id: 15,
    name: "Тирамису Латте",
    description: "Двойной эспрессо, молочная пена, сироп Tia Maria, корица, какао",
    price: 280,
    category: "Напитки",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=400&fit=crop&auto=format",
    tags: ["вегетарианское"],
    isNew: true,
  },
  {
    id: 16,
    name: "San Pellegrino",
    description: "Минеральная газированная вода, 0.75 л",
    price: 180,
    category: "Напитки",
    image: "https://images.unsplash.com/photo-1559839914-17aae19cec71?w=600&h=400&fit=crop&auto=format",
    tags: ["вегетарианское"],
  },

  // Десерты
  {
    id: 17,
    name: "Тирамису",
    description: "Классический тирамису с савоярди, маскарпоне, эспрессо и какао",
    price: 360,
    category: "Десерты",
    image: "https://images.unsplash.com/photo-1714385905983-6f8e06fffae1?w=600&h=400&fit=crop&auto=format",
    tags: ["вегетарианское"],
    popular: true,
  },
  {
    id: 18,
    name: "Панна Котта",
    description: "Нежная ванильная панна котта с соусом из лесных ягод",
    price: 320,
    category: "Десерты",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&h=400&fit=crop&auto=format",
    tags: ["вегетарианское"],
    isNew: true,
  },
  {
    id: 19,
    name: "Канноли",
    description: "Хрустящие трубочки из теста с кремом из рикотты, цукатами и фисташками",
    price: 290,
    category: "Десерты",
    image: "https://images.unsplash.com/photo-1600835768553-0cc19062f912?w=600&h=400&fit=crop&auto=format",
    tags: ["вегетарианское"],
  },
];

export const categories: Category[] = ["Паста", "Пицца", "Салаты", "Напитки", "Десерты"];
