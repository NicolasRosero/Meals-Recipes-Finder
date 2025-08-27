import { Grid, GridItem, useDisclosure } from "@chakra-ui/react";
import Header from "./components/Header";
import SideNav from "./components/SideNav";
import MainContent from "./components/MainContent";
import { Fragment, useState } from "react";
import { CategoriesResponse, Category, Meal, MealDetails, MealsRespones, SearchForm } from "./types";
import useHttpData from "./hooks/useHttpData";
import axios from "axios";
import RecipeModal from "./components/RecipeModal";
import useFetch from "./hooks/useFetch";

const baseUrl = 'https://www.themealdb.com/api/json/v1/1/';
const urlCategories = `${baseUrl}categories.php`;
const makeMealUrl = (category: Category) => `${baseUrl}filter.php?c=${category.strCategory}`;
const defaultCategory = {
  idCategory: '1',
  strCategory: 'Beef'
};

function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category>(defaultCategory);

  const {
    data: categories,
    loading: loadingCategory
  } = useHttpData<Category, CategoriesResponse>(urlCategories, 'categories');

  const {
    data: meals,
    loading: loadingMeal,
    setData: setMeals,
    setLoading: loadingMeals
  } = useHttpData<Meal, MealsRespones>(makeMealUrl(selectedCategory), 'meals');

  // Propiedades para la modal de receta seleccionada
  const { isOpen, onOpen, onClose } = useDisclosure();

  // Función para buscar los platos por nombre
  const searchApi = (searchForm: SearchForm) => {
    const url = `${baseUrl}search.php?s=${searchForm.search}`;

    loadingMeals(true);

    axios.get<MealsRespones>(url)
      .then(({data}) => setMeals(data.meals))
      .catch((error) => {
        console.error('Ha ocurrido un error al consultar los platos', error);
        loadingMeals(false);
      })
      .finally(() => loadingMeals(false));
  };

  // Función para buscar los detalles de una receta
  const { fetch, loading: loadingDetails, data: recipeDetail } = useFetch<MealDetails>();
  const searchMealDetails = (meal: Meal) => {
    onOpen();
    fetch(`${baseUrl}lookup.php?i=${meal.idMeal}`);
  };

  return (
    <Fragment>
      <Grid
        templateAreas={`"header header"
                        "nav main"`}
        gridTemplateRows={'60px 1fr'}
        gridTemplateColumns={{ sm: `0 1fr `, md: `250px 1fr` }}
        fontSize={14}
      >
        <GridItem
          pt='7px'
          bg='white'
          area={'header'}
          pos="sticky"
          top="0"
          boxShadow="lg"
          zIndex="1"
        >
          <Header onSubmit={searchApi} />
        </GridItem>
        <GridItem
          p='5'
          area={'nav'}
          height='calc(100vh - 60px)'
          pos="sticky"
          top="60px"
          left="0"
          overflowY="auto"
        >
          <SideNav
            categories={categories}
            loading={loadingCategory}
            selected={selectedCategory}
            onClick={setSelectedCategory}
        />
        </GridItem>
        <GridItem p='4' bg="gray.100" area={'main'}>
          <MainContent meals={meals} loading={loadingMeal} openRecipe={searchMealDetails} />
        </GridItem>
      </Grid>
      <RecipeModal data={recipeDetail} isOpen={isOpen} loading={loadingDetails} onClose={onClose} />
    </Fragment>
  );
}

export default App
