import { Card, CardBody, CardFooter, Heading, Skeleton, SkeletonText } from "@chakra-ui/react";

const SkeletonCard = () => {
  return (
    <Card boxShadow="lg">
      <CardBody>
        <Skeleton height="200px" borderRadius="lg" />

        <Heading size="md" color="red.400">
          <SkeletonText
            noOfLines={1}
            skeletonHeight="10"
            mt="4px"
            width="200px"
          />
        </Heading>
      </CardBody>

      <CardFooter pt="0">
        <Skeleton height="40px" width="100px" borderRadius="lg" />
      </CardFooter>
    </Card>
  );
};

export default SkeletonCard;
