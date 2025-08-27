import { Heading, Image, ListItem, ModalBody, ModalCloseButton, ModalHeader, OrderedList, Text } from "@chakra-ui/react";
import { MealDetails } from "../types";

type Props = {
  data: MealDetails;
};

const joinIngredients = (data: MealDetails) => {
  const ingredients = [];

  for (let index = 1; index < 20; index++) {
    const ingredient = data[`strIngredient${index}`];
    const measure = data[`strMeasure${index}`];

    if(ingredient !== "") {
      ingredients.push(`${ingredient} - ${measure}`);
    }
  }

  return ingredients;
};

const RecipeModalDetail = ({ data }: Props) => {
  const ingredientsToPrint = joinIngredients(data);

  return (
    <>
      <ModalHeader>{data.strMeal}</ModalHeader>
      <ModalCloseButton />
      <ModalBody>
        <Image src={data.strMealThumb}  width='100%' borderRadius={6} alt={data.strMeal} />

        <Heading my={4} size='md'>
          Ingredients
        </Heading>

        <OrderedList>
          {ingredientsToPrint.map((item) => (
            <ListItem key={item}>{item}</ListItem>
          ))}
        </OrderedList>

        <Heading my={4} size='md'>
          Instructions
        </Heading>

        <Text whiteSpace='pre-line'>
          {data.strInstructions}
        </Text>
      </ModalBody>
    </>
  );
};

export default RecipeModalDetail;
