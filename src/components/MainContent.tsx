import { SimpleGrid } from "@chakra-ui/react";
import { Meal } from "../types";
import MealCard from "./MealCard";
import SkeletonCard from "./SkeletonCard";

type Props = {
  meals: Meal[];
  loading: boolean;
  openRecipe: (meal: Meal) => void
};

const MainContent = ({ meals, loading, openRecipe }: Props) => {
  const mealSkeletons = [1, 2, 3, 4, 5, 6, 7, 8];

  return loading ? (
    <SimpleGrid columns={[2, null, 3]} spacing="20px">
      {mealSkeletons.map((x) => <SkeletonCard key={x} />)}
    </SimpleGrid>
  ) : (
    <SimpleGrid columns={[2, null, 3]} spacing="20px">
      {meals.map((item: Meal) => <MealCard key={item.idMeal} meal={item} openRecipe={()=> openRecipe(item)} /> )}
    </SimpleGrid>
  );
};

export default MainContent;
