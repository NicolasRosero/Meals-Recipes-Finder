import { Container, SkeletonText } from "@chakra-ui/react";

const RecipeModalSkeleton = () => {
  return (
    <Container>
      <SkeletonText noOfLines={1} skeletonHeight={8} my={5} />
      <SkeletonText noOfLines={1} skeletonHeight={280} my={3} borderRadius={200}/>
      <SkeletonText noOfLines={10} spacing={4}/>
    </Container>
  );
};

export default RecipeModalSkeleton;
