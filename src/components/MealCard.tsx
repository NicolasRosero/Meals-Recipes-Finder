import { Button, Card, CardBody, CardFooter, Heading, Image, Text } from "@chakra-ui/react";
import { Meal } from "../types";

type Props = {
  meal: Meal;
  openRecipe: () => void;
};

const MealCard = ({ meal, openRecipe }: Props) => {
  return (
    <Card boxShadow="lg">
      <CardBody>
        <Image
          src={meal.strMealThumb}
          alt={`Image of ${meal.strMeal}`}
          borderRadius="lg"
        />

        <Heading size="md" color="red.400">
          <Text mt="4">{meal.strMeal}</Text>
        </Heading>
      </CardBody>

      <CardFooter pt="0">
        <Button bgColor="red.400" color="white" onClick={openRecipe}>
          Show recipe
        </Button>
      </CardFooter>
    </Card>
  );
};

export default MealCard;
