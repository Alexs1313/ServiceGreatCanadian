import type {ImageSourcePropType} from 'react-native';

import {diningImages} from './assets';

export type DiningImageKey = keyof typeof diningImages;

export type DiningMenuItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  imageKey: DiningImageKey;
};

export const DINING_MENU: DiningMenuItem[] = [
  {
    id: 'copperhorn-steak',
    name: 'Copperhorn Steak Plate',
    category: 'STEAKHOUSE',
    price: 34,
    description:
      'Grilled steak with seasonal sides, warm sauce, and a polished dinner-style presentation inspired by a fine dining steakhouse atmosphere.',
    imageKey: 'guest_stay_menu_copperhorn_steak_plate',
  },
  {
    id: 'chopsticks-noodle',
    name: 'Chopsticks Noodle Bowl',
    category: 'ASIAN CUISINE',
    price: 18,
    description:
      'A warm noodle bowl with savoury broth, vegetables, herbs, and classic Asian-inspired flavours for a comforting casino resort meal.',
    imageKey: 'guest_stay_menu_chopsticks_noodle_bowl',
  },
  {
    id: 'lobster-legend',
    name: 'Lobster Legend Seafood Noodles',
    category: 'SEAFOOD',
    price: 26,
    description:
      'A stylish seafood noodle plate with coastal flavours, tender seafood pieces, and a relaxed dining mood inspired by Teochew cuisine.',
    imageKey: 'guest_stay_menu_lobster_legend_seafood_noodles',
  },
  {
    id: 'casual-gastropub-burger',
    name: 'Casual Gastropub Burger',
    category: 'GASTROPUB',
    price: 21,
    description:
      'A hearty burger with crisp toppings, savoury sauce, and a pub-style side for guests who want a filling classic meal.',
    imageKey: 'guest_stay_menu_casual_gastropub_burger',
  },
  {
    id: 'northern-lights-bar-bites',
    name: 'Northern Lights Bar Bites',
    category: 'BAR BITES',
    price: 16,
    description:
      'A shareable plate with elevated small bites, ideal for pairing with drinks or enjoying during an evening lounge visit.',
    imageKey: 'guest_stay_menu_northern_lights_bar_bites',
  },
  {
    id: 'lobby-grab-go',
    name: 'Lobby Grab & Go Sandwich',
    category: 'QUICK BITES',
    price: 12,
    description:
      'A fresh sandwich served with a simple side, made for guests who need a quick and easy meal from the hotel lobby.',
    imageKey: 'guest_stay_menu_lobby_grab_and_go_sandwich',
  },
  {
    id: 'pizzaiolo-slice',
    name: 'Pizzaiolo Gourmet Slice Set',
    category: 'PIZZA',
    price: 15,
    description:
      'Fresh gourmet pizza slices with rich toppings, crisp crust, and a casual dining style for a fast resort meal.',
    imageKey: 'guest_stay_menu_pizzaiolo_gourmet_slice_set',
  },
  {
    id: 'big-smoke-burger',
    name: 'Big Smoke Burger Plate',
    category: 'BURGER',
    price: 23,
    description:
      'A juicy Canadian beef burger served with fries or poutine-style sides for a bold comfort food option.',
    imageKey: 'guest_stay_menu_big_smoke_burger_plate',
  },
  {
    id: 'mary-browns-chicken',
    name: "Mary Brown's Chicken Meal",
    category: 'CHICKEN',
    price: 19,
    description:
      'Freshly made chicken with a warm side, crispy texture, and familiar comfort-food flavour for an easy dining choice.',
    imageKey: 'guest_stay_menu_mary_browns_chicken_meal',
  },
  {
    id: 'classic-poutine',
    name: 'Classic Poutine Bowl',
    category: 'COMFORT FOOD',
    price: 14,
    description:
      'Golden fries topped with cheese curds and rich gravy, perfect as a filling snack or a casual shared plate.',
    imageKey: 'guest_stay_menu_classic_poutine_bowl',
  },
  {
    id: 'coastal-rice',
    name: 'Coastal Rice Plate',
    category: 'RICE DISH',
    price: 20,
    description:
      'A warm rice-based dish with savoury toppings, vegetables, and balanced flavours for guests who prefer a lighter but satisfying meal.',
    imageKey: 'guest_stay_menu_coastal_rice_plate',
  },
  {
    id: 'craft-beer-snacks',
    name: 'Craft Beer Snack Board',
    category: 'PUB SNACKS',
    price: 18,
    description:
      'A casual snack board with salty bites, small sides, and shareable flavours designed for a relaxed gastropub-style visit.',
    imageKey: 'guest_stay_menu_craft_beer_snack_board',
  },
  {
    id: 'cocktail-lounge',
    name: 'Cocktail Lounge Plate',
    category: 'LOUNGE',
    price: 17,
    description:
      'A refined small plate with savoury bites and elegant presentation, ideal for the Northern Lights Bar atmosphere.',
    imageKey: 'guest_stay_menu_cocktail_lounge_plate',
  },
  {
    id: 'morning-coffee-pastry',
    name: 'Morning Coffee & Pastry',
    category: 'BREAKFAST',
    price: 9,
    description:
      'Fresh coffee with a soft pastry, designed for a quick morning start before events, travel, or resort activities.',
    imageKey: 'guest_stay_menu_morning_coffee_and_pastry',
  },
  {
    id: 'fresh-lobby-fruit',
    name: 'Fresh Lobby Fruit Cup',
    category: 'HEALTHY',
    price: 8,
    description:
      'A bright fruit cup with seasonal pieces and a clean, refreshing taste for guests who want something light.',
    imageKey: 'guest_stay_menu_fresh_lobby_fruit_cup',
  },
  {
    id: 'chicken-sandwich-combo',
    name: 'Chicken Sandwich Combo',
    category: 'QUICK MEAL',
    price: 16,
    description:
      'A warm chicken sandwich with a side and drink-style pairing, made for a simple and practical lunch option.',
    imageKey: 'guest_stay_menu_chicken_sandwich_combo',
  },
  {
    id: 'vegetarian-pizza',
    name: 'Vegetarian Gourmet Pizza',
    category: 'VEGETARIAN',
    price: 15,
    description:
      'A fresh pizza option with vegetables, herbs, and melted cheese for guests who prefer a lighter casual plate.',
    imageKey: 'guest_stay_menu_vegetarian_gourmet_pizza',
  },
  {
    id: 'asian-soup-cup',
    name: 'Asian Soup Cup',
    category: 'SOUP',
    price: 11,
    description:
      'A smaller warm soup with broth, noodles or rice elements, and gentle seasoning for a quick comfort meal.',
    imageKey: 'guest_stay_menu_asian_soup_cup',
  },
  {
    id: 'private-room-dinner',
    name: 'Private Room Dinner Set',
    category: 'PRIVATE DINING',
    price: 39,
    description:
      'A refined dinner-style set inspired by private room dining, suitable for celebrations, small groups, or a more polished evening.',
    imageKey: 'guest_stay_menu_private_room_dinner_set',
  },
  {
    id: 'sweet-dessert-bite',
    name: 'Sweet Dessert Bite Plate',
    category: 'DESSERT',
    price: 10,
    description:
      'A small dessert plate with sweet bites, soft texture, and a pleasant finish after dinner or drinks.',
    imageKey: 'guest_stay_menu_sweet_dessert_bite_plate',
  },
];

export function getDiningItemById(id: string): DiningMenuItem | undefined {
  return DINING_MENU.find(item => item.id === id);
}

export function getDiningItemImage(item: DiningMenuItem): ImageSourcePropType {
  return diningImages[item.imageKey];
}

export function formatDiningPrice(price: number): string {
  return `$${price}`;
}
