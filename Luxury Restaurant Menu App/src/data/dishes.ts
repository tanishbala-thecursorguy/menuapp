export interface Dish {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  ingredients: string[];
  preparationTime: string;
  servingSize: string;
  allergens: string[];
  isFeatured?: boolean;
  isChefSpecial?: boolean;
}

export const dishes: Dish[] = [
  // Featured/Chef's Specials
  {
    id: 1,
    name: "Wagyu Beef Tenderloin",
    description: "Premium A5 Wagyu with truffle reduction and seasonal vegetables",
    price: "125",
    image: "https://images.unsplash.com/photo-1682159173065-2b49ffd61adb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWNoZWxpbiUyMHN0YXIlMjBiZWVmJTIwc3RlYWt8ZW58MXx8fHwxNzU3Nzk3MTg4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Chef's Special",
    ingredients: ["A5 Wagyu beef tenderloin", "Black truffle", "Seasonal vegetables", "Red wine reduction", "Herb butter", "Sea salt", "Roasted garlic"],
    preparationTime: "25 minutes",
    servingSize: "280g",
    allergens: ["Dairy"],
    isFeatured: true,
    isChefSpecial: true
  },
  {
    id: 2,
    name: "Atlantic Lobster Thermidor",
    description: "Fresh lobster with cognac cream sauce and gruyère cheese",
    price: "95",
    image: "https://images.unsplash.com/photo-1663852332452-92253b467e24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzZWFmb29kJTIwZGlzaCUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzU3Nzk3MTg2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Seafood",
    ingredients: ["Atlantic lobster", "Cognac", "Heavy cream", "Gruyère cheese", "Shallots", "Fresh herbs", "White wine", "Butter"],
    preparationTime: "30 minutes",
    servingSize: "450g",
    allergens: ["Shellfish", "Dairy", "Alcohol"],
    isFeatured: true
  },
  {
    id: 3,
    name: "Omakase Sushi Selection",
    description: "Chef's choice of 12 pieces finest sashimi and nigiri",
    price: "180",
    image: "https://images.unsplash.com/photo-1625114985143-e4a69c970570?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzdXNoaSUyMGphcGFuZXNlJTIwZmluZSUyMGRpbmluZ3xlbnwxfHx8fDE3NTc3OTcxOTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Sushi",
    ingredients: ["Premium sashimi-grade fish", "Sushi rice", "Nori", "Wasabi", "Pickled ginger", "Soy sauce", "Sesame seeds"],
    preparationTime: "20 minutes",
    servingSize: "12 pieces",
    allergens: ["Fish", "Soy", "Sesame"],
    isFeatured: true
  },
  {
    id: 4,
    name: "Pan-Seared Foie Gras",
    description: "Duck foie gras with cherry gastrique and brioche",
    price: "85",
    image: "https://images.unsplash.com/photo-1643757343278-5d50309dfa44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwZmluZSUyMGRpbmluZyUyMHBsYXRlfGVufDF8fHx8MTc1Nzc5NzE4M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Appetizer",
    ingredients: ["Duck foie gras", "Fresh cherries", "Red wine vinegar", "Brioche", "Microgreens", "Honey", "Butter"],
    preparationTime: "15 minutes",
    servingSize: "120g",
    allergens: ["Dairy", "Gluten"],
    isFeatured: true
  },

  // Appetizers
  {
    id: 5,
    name: "Tuna Tartare",
    description: "Yellowfin tuna with avocado, citrus, and sesame oil",
    price: "32",
    image: "https://images.unsplash.com/photo-1695606452818-e70080df9e4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwYXBwZXRpemVyJTIwZmluZSUyMGRpbmluZ3xlbnwxfHx8fDE3NTc3OTkyODh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Appetizer",
    ingredients: ["Yellowfin tuna", "Avocado", "Lime juice", "Sesame oil", "Soy sauce", "Cucumber", "Microgreens", "Sesame seeds"],
    preparationTime: "10 minutes",
    servingSize: "150g",
    allergens: ["Fish", "Soy", "Sesame"]
  },
  {
    id: 6,
    name: "Oysters Rockefeller",
    description: "Fresh Blue Point oysters with herb butter and Pernod",
    price: "24",
    image: "https://images.unsplash.com/photo-1643757343278-5d50309dfa44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwZmluZSUyMGRpbmluZyUyMHBsYXRlfGVufDF8fHx8MTc1Nzc5NzE4M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Appetizer",
    ingredients: ["Blue Point oysters", "Spinach", "Pernod", "Butter", "Shallots", "Breadcrumbs", "Parsley", "Parmesan cheese"],
    preparationTime: "12 minutes",
    servingSize: "6 pieces",
    allergens: ["Shellfish", "Dairy", "Gluten", "Alcohol"]
  },
  {
    id: 7,
    name: "Burrata Caprese",
    description: "Creamy burrata with heirloom tomatoes and basil oil",
    price: "28",
    image: "https://images.unsplash.com/photo-1695606452818-e70080df9e4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwYXBwZXRpemVyJTIwZmluZSUyMGRpbmluZ3xlbnwxfHx8fDE3NTc3OTkyODh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Appetizer",
    ingredients: ["Burrata cheese", "Heirloom tomatoes", "Fresh basil", "Extra virgin olive oil", "Balsamic reduction", "Sea salt", "Cracked pepper"],
    preparationTime: "8 minutes",
    servingSize: "200g",
    allergens: ["Dairy"]
  },

  // Soups
  {
    id: 8,
    name: "Lobster Bisque",
    description: "Rich lobster bisque with cognac and cream",
    price: "22",
    image: "https://images.unsplash.com/photo-1718939043990-83078968ae7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzb3VwJTIwZmluZSUyMGRpbmluZ3xlbnwxfHx8fDE3NTc3OTkyOTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Soup",
    ingredients: ["Lobster shells", "Heavy cream", "Cognac", "Tomato paste", "Onions", "Carrots", "Celery", "Fish stock", "Fresh herbs"],
    preparationTime: "45 minutes",
    servingSize: "250ml",
    allergens: ["Shellfish", "Dairy", "Alcohol"]
  },
  {
    id: 9,
    name: "French Onion Soup",
    description: "Caramelized onion soup with gruyère and herbs",
    price: "18",
    image: "https://images.unsplash.com/photo-1718939043990-83078968ae7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzb3VwJTIwZmluZSUyMGRpbmluZ3xlbnwxfHx8fDE3NTc3OTkyOTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Soup",
    ingredients: ["Yellow onions", "Beef stock", "Gruyère cheese", "White wine", "Thyme", "Bay leaves", "Baguette", "Butter"],
    preparationTime: "40 minutes",
    servingSize: "300ml",
    allergens: ["Dairy", "Gluten", "Alcohol"]
  },

  // Salads
  {
    id: 10,
    name: "Caesar Salad",
    description: "Romaine lettuce with anchovy dressing and parmesan",
    price: "24",
    image: "https://images.unsplash.com/photo-1660120447916-123439b05c40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwc2FsYWQlMjBsdXh1cnklMjByZXN0YXVyYW50fGVufDF8fHx8MTc1Nzc5OTI5M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Salad",
    ingredients: ["Romaine lettuce", "Anchovies", "Parmesan cheese", "Croutons", "Egg yolk", "Garlic", "Lemon juice", "Olive oil", "Worcestershire sauce"],
    preparationTime: "10 minutes",
    servingSize: "250g",
    allergens: ["Fish", "Dairy", "Gluten", "Eggs"]
  },
  {
    id: 11,
    name: "Arugula Salad",
    description: "Wild arugula with pear, walnuts, and gorgonzola",
    price: "26",
    image: "https://images.unsplash.com/photo-1660120447916-123439b05c40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwc2FsYWQlMjBsdXh1cnklMjByZXN0YXVyYW50fGVufDF8fHx8MTc1Nzc5OTI5M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Salad",
    ingredients: ["Wild arugula", "Anjou pears", "Candied walnuts", "Gorgonzola cheese", "Balsamic vinaigrette", "Honey", "Dijon mustard"],
    preparationTime: "8 minutes",
    servingSize: "200g",
    allergens: ["Nuts", "Dairy"]
  },

  // Seafood
  {
    id: 12,
    name: "Chilean Sea Bass",
    description: "Miso-glazed sea bass with bok choy and shiitake",
    price: "68",
    image: "https://images.unsplash.com/photo-1725168098526-cc06b16c0109?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwZmlzaCUyMHNlYWZvb2QlMjBnb3VybWV0fGVufDF8fHx8MTc1Nzc5OTI4M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Seafood",
    ingredients: ["Chilean sea bass", "White miso", "Mirin", "Sake", "Baby bok choy", "Shiitake mushrooms", "Ginger", "Scallions"],
    preparationTime: "20 minutes",
    servingSize: "220g",
    allergens: ["Fish", "Soy", "Alcohol"]
  },
  {
    id: 13,
    name: "Pan-Seared Scallops",
    description: "Diver scallops with cauliflower purée and pancetta",
    price: "52",
    image: "https://images.unsplash.com/photo-1698434939525-dd584e446a29?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwc2NhbGxvcHMlMjBzZWFmb29kfGVufDF8fHx8MTc1Nzc5OTI3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Seafood",
    ingredients: ["Diver scallops", "Cauliflower", "Pancetta", "Heavy cream", "Butter", "White wine", "Thyme", "Microgreens"],
    preparationTime: "15 minutes",
    servingSize: "180g",
    allergens: ["Shellfish", "Dairy", "Alcohol"]
  },
  {
    id: 14,
    name: "Grilled Atlantic Salmon",
    description: "Herb-crusted salmon with lemon butter and asparagus",
    price: "48",
    image: "https://images.unsplash.com/photo-1735315050688-010b5b548054?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwc2FsbW9uJTIwZGlzaCUyMGZpbmUlMjBkaW5pbmd8ZW58MXx8fHwxNzU3Nzk5MjcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Seafood",
    ingredients: ["Atlantic salmon", "Fresh herbs", "Lemon", "Butter", "Asparagus", "Garlic", "Olive oil", "White pepper"],
    preparationTime: "18 minutes",
    servingSize: "200g",
    allergens: ["Fish", "Dairy"]
  },

  // Meat
  {
    id: 15,
    name: "Rack of Lamb",
    description: "Herb-crusted lamb with ratatouille and red wine jus",
    price: "72",
    image: "https://images.unsplash.com/photo-1708202772083-309ec5be3fa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBsYW1iJTIwcmFjayUyMGdvdXJtZXR8ZW58MXx8fHwxNzU3Nzk5MjczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Meat",
    ingredients: ["Rack of lamb", "Fresh herbs", "Breadcrumbs", "Eggplant", "Zucchini", "Tomatoes", "Red wine", "Garlic", "Rosemary"],
    preparationTime: "25 minutes",
    servingSize: "300g",
    allergens: ["Gluten", "Alcohol"]
  },
  {
    id: 16,
    name: "Duck Breast",
    description: "Roasted duck breast with cherry sauce and potato gratin",
    price: "58",
    image: "https://images.unsplash.com/photo-1643757343278-5d50309dfa44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwZmluZSUyMGRpbmluZyUyMHBsYXRlfGVufDF8fHx8MTc1Nzc5NzE4M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Poultry",
    ingredients: ["Duck breast", "Fresh cherries", "Port wine", "Potatoes", "Heavy cream", "Gruyère cheese", "Thyme", "Butter"],
    preparationTime: "30 minutes",
    servingSize: "250g",
    allergens: ["Dairy", "Alcohol"]
  },
  {
    id: 17,
    name: "Filet Mignon",
    description: "Center-cut beef tenderloin with mushroom ragout",
    price: "89",
    image: "https://images.unsplash.com/photo-1682159173065-2b49ffd61adb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWNoZWxpbiUyMHN0YXIlMjBiZWVmJTIwc3RlYWt8ZW58MXx8fHwxNzU3Nzk3MTg4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Meat",
    ingredients: ["Beef tenderloin", "Mixed mushrooms", "Red wine", "Beef stock", "Shallots", "Fresh herbs", "Butter", "Garlic"],
    preparationTime: "20 minutes",
    servingSize: "250g",
    allergens: ["Dairy", "Alcohol"]
  },
  {
    id: 18,
    name: "Pork Tenderloin",
    description: "Apple-glazed pork with Brussels sprouts and bacon",
    price: "42",
    image: "https://images.unsplash.com/photo-1721223016620-d5131fe3b660?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwb3JrJTIwdGVuZGVybG9pbiUyMGZpbmUlMjBkaW5pbmd8ZW58MXx8fHwxNzU3Nzk5MjgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Meat",
    ingredients: ["Pork tenderloin", "Apple cider", "Brussels sprouts", "Bacon", "Onions", "Apple cider vinegar", "Dijon mustard", "Fresh thyme"],
    preparationTime: "22 minutes",
    servingSize: "200g",
    allergens: []
  },
  {
    id: 19,
    name: "Chicken Breast",
    description: "Herb-roasted chicken with seasonal vegetables",
    price: "38",
    image: "https://images.unsplash.com/photo-1700324638718-dade543770fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwY2hpY2tlbiUyMGJyZWFzdCUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzU3Nzk5Mjc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Poultry",
    ingredients: ["Free-range chicken breast", "Seasonal vegetables", "Fresh herbs", "Olive oil", "Garlic", "Lemon", "White wine", "Butter"],
    preparationTime: "25 minutes",
    servingSize: "220g",
    allergens: ["Dairy", "Alcohol"]
  },

  // Pasta
  {
    id: 20,
    name: "Truffle Risotto",
    description: "Arborio rice with black truffle and parmigiano-reggiano",
    price: "75",
    image: "https://images.unsplash.com/photo-1627207644206-a2040d60ecad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwcGFzdGElMjBpdGFsaWFuJTIwY3Vpc2luZXxlbnwxfHx8fDE3NTc2OTQwNzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Pasta",
    ingredients: ["Arborio rice", "Black truffle", "Parmigiano-Reggiano", "White wine", "Vegetable stock", "Onions", "Butter", "Olive oil"],
    preparationTime: "25 minutes",
    servingSize: "350g",
    allergens: ["Dairy", "Alcohol"]
  },
  {
    id: 21,
    name: "Lobster Ravioli",
    description: "House-made ravioli with lobster and sage brown butter",
    price: "58",
    image: "https://images.unsplash.com/photo-1627207644206-a2040d60ecad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwcGFzdGElMjBpdGFsaWFuJTIwY3Vpc2luZXxlbnwxfHx8fDE3NTc2OTQwNzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Pasta",
    ingredients: ["Fresh pasta dough", "Lobster meat", "Ricotta cheese", "Sage", "Butter", "Parmesan cheese", "Eggs", "White wine"],
    preparationTime: "20 minutes",
    servingSize: "300g",
    allergens: ["Shellfish", "Dairy", "Gluten", "Eggs", "Alcohol"]
  },
  {
    id: 22,
    name: "Osso Buco Pappardelle",
    description: "Braised veal shank with wide ribbon pasta",
    price: "46",
    image: "https://images.unsplash.com/photo-1627207644206-a2040d60ecad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwcGFzdGElMjBpdGFsaWFuJTIwY3Vpc2luZXxlbnwxfHx8fDE3NTc2OTQwNzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Pasta",
    ingredients: ["Veal shank", "Pappardelle pasta", "Tomatoes", "Red wine", "Carrots", "Celery", "Onions", "Gremolata", "Parmesan cheese"],
    preparationTime: "35 minutes",
    servingSize: "400g",
    allergens: ["Gluten", "Dairy", "Alcohol"]
  },

  // Vegetarian
  {
    id: 23,
    name: "Roasted Vegetable Tart",
    description: "Seasonal vegetables with goat cheese and herb crust",
    price: "34",
    image: "https://images.unsplash.com/photo-1658076998285-eeca4e830d55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB2ZWdldGFyaWFuJTIwZGlzaCUyMGdvdXJtZXR8ZW58MXx8fHwxNzU3Nzk5Mjg2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Vegetarian",
    ingredients: ["Puff pastry", "Seasonal vegetables", "Goat cheese", "Fresh herbs", "Olive oil", "Balsamic glaze", "Pine nuts", "Arugula"],
    preparationTime: "30 minutes",
    servingSize: "250g",
    allergens: ["Dairy", "Gluten", "Nuts"]
  },
  {
    id: 24,
    name: "Stuffed Portobello",
    description: "Grilled portobello with quinoa and Mediterranean vegetables",
    price: "28",
    image: "https://images.unsplash.com/photo-1658076998285-eeca4e830d55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB2ZWdldGFyaWFuJTIwZGlzaCUyMGdvdXJtZXR8ZW58MXx8fHwxNzU3Nzk5Mjg2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Vegetarian",
    ingredients: ["Portobello mushrooms", "Quinoa", "Roasted peppers", "Zucchini", "Feta cheese", "Olives", "Fresh herbs", "Olive oil"],
    preparationTime: "20 minutes",
    servingSize: "200g",
    allergens: ["Dairy"]
  },

  // Desserts
  {
    id: 25,
    name: "Valrhona Chocolate Soufflé",
    description: "Dark chocolate soufflé with gold leaf and vanilla bean ice cream",
    price: "45",
    image: "https://images.unsplash.com/photo-1753722157947-8a50f04a9309?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwZGVzc2VydCUyMGNob2NvbGF0ZXxlbnwxfHx8fDE3NTc3OTcxOTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Dessert",
    ingredients: ["Valrhona dark chocolate", "Eggs", "Sugar", "Butter", "Vanilla bean ice cream", "Gold leaf", "Grand Marnier"],
    preparationTime: "25 minutes",
    servingSize: "180g",
    allergens: ["Dairy", "Eggs", "Alcohol"]
  },
  {
    id: 26,
    name: "Crème Brûlée",
    description: "Vanilla bean custard with caramelized sugar crust",
    price: "18",
    image: "https://images.unsplash.com/photo-1753722157947-8a50f04a9309?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwZGVzc2VydCUyMGNob2NvbGF0ZXxlbnwxfHx8fDE3NTc3OTcxOTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Dessert",
    ingredients: ["Heavy cream", "Vanilla beans", "Egg yolks", "Sugar", "Brown sugar", "Fresh berries"],
    preparationTime: "15 minutes + 4 hours chilling",
    servingSize: "120g",
    allergens: ["Dairy", "Eggs"]
  },
  {
    id: 27,
    name: "Tiramisu",
    description: "Classic Italian dessert with espresso and mascarpone",
    price: "22",
    image: "https://images.unsplash.com/photo-1753722157947-8a50f04a9309?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwZGVzc2VydCUyMGNob2NvbGF0ZXxlbnwxfHx8fDE3NTc3OTcxOTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Dessert",
    ingredients: ["Mascarpone cheese", "Ladyfinger cookies", "Espresso", "Marsala wine", "Egg yolks", "Sugar", "Cocoa powder", "Dark chocolate"],
    preparationTime: "30 minutes + 6 hours chilling",
    servingSize: "150g",
    allergens: ["Dairy", "Eggs", "Gluten", "Alcohol"]
  },
  {
    id: 28,
    name: "Lemon Tart",
    description: "Meyer lemon curd with almond crust and meringue",
    price: "20",
    image: "https://images.unsplash.com/photo-1753722157947-8a50f04a9309?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwZGVzc2VydCUyMGNob2NvbGF0ZXxlbnwxfHx8fDE3NTc3OTcxOTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Dessert",
    ingredients: ["Meyer lemons", "Eggs", "Butter", "Sugar", "Almond flour", "Flour", "Cream", "Vanilla extract"],
    preparationTime: "35 minutes + 2 hours chilling",
    servingSize: "130g",
    allergens: ["Dairy", "Eggs", "Gluten", "Nuts"]
  },

  // Additional Main Courses
  {
    id: 29,
    name: "Roasted Quail",
    description: "Herb-roasted quail with wild rice and cranberry sauce",
    price: "55",
    image: "https://images.unsplash.com/photo-1643757343278-5d50309dfa44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwZmluZSUyMGRpbmluZyUyMHBsYXRlfGVufDF8fHx8MTc1Nzc5NzE4M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Poultry",
    ingredients: ["Quail", "Wild rice", "Cranberries", "Pine nuts", "Fresh herbs", "Red wine", "Honey", "Butter"],
    preparationTime: "30 minutes",
    servingSize: "200g",
    allergens: ["Nuts", "Dairy", "Alcohol"]
  },
  {
    id: 30,
    name: "Venison Medallions",
    description: "Pan-seared venison with juniper berry sauce",
    price: "78",
    image: "https://images.unsplash.com/photo-1682159173065-2b49ffd61adb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWNoZWxpbiUyMHN0YXIlMjBiZWVmJTIwc3RlYWt8ZW58MXx8fHwxNzU3Nzk3MTg4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Meat",
    ingredients: ["Venison medallions", "Juniper berries", "Red wine", "Game stock", "Root vegetables", "Fresh herbs", "Butter", "Blackcurrants"],
    preparationTime: "22 minutes",
    servingSize: "240g",
    allergens: ["Dairy", "Alcohol"]
  },
  {
    id: 31,
    name: "Halibut Fillet",
    description: "Alaskan halibut with lemon-herb butter and roasted vegetables",
    price: "62",
    image: "https://images.unsplash.com/photo-1725168098526-cc06b16c0109?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwZmlzaCUyMHNlYWZvb2QlMjBnb3VybWV0fGVufDF8fHx8MTc1Nzc5OTI4M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Seafood",
    ingredients: ["Alaskan halibut", "Lemon", "Fresh herbs", "Butter", "Seasonal vegetables", "White wine", "Capers", "Olive oil"],
    preparationTime: "18 minutes",
    servingSize: "210g",
    allergens: ["Fish", "Dairy", "Alcohol"]
  },
  {
    id: 32,
    name: "Beef Short Ribs",
    description: "Braised short ribs with red wine and root vegetables",
    price: "65",
    image: "https://images.unsplash.com/photo-1682159173065-2b49ffd61adb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWNoZWxpbiUyMHN0YXIlMjBiZWVmJTIwc3RlYWt8ZW58MXx8fHwxNzU3Nzk3MTg4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Meat",
    ingredients: ["Beef short ribs", "Red wine", "Root vegetables", "Beef stock", "Tomato paste", "Fresh herbs", "Garlic", "Onions"],
    preparationTime: "3 hours",
    servingSize: "350g",
    allergens: ["Alcohol"]
  }
];

export const getFeaturedDishes = () => dishes.filter(dish => dish.isFeatured);
export const getDishesByCategory = (category: string) => dishes.filter(dish => dish.category === category);
export const getAllCategories = () => [...new Set(dishes.map(dish => dish.category))];