// Tipos para las categorías
export type Category = {
  idCategory: string;
  strCategory?: string;
  strCategoryThumb?: string;
  strCategoryDescription?: string;
};

export type CategoriesResponse = {
  categories: Category[];
};

// Tipos para los platos
export type Meal = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
};

export type MealsRespones = {
  meals: Meal[];
}

export type MealDetails = {
  [key: string]: string;
};

// Tipo para el cambo de busqueda de los platos
export type SearchForm = {
  search: string;
};
