import { Heading, Link, SkeletonText, VStack } from "@chakra-ui/react";
import { Category } from "../types";

type Props = {
  categories: Category[];
  loading: boolean;
  selected: Category;
  onClick: (category: Category) => void
};

const SideNav = ({ categories, loading, selected, onClick }: Props) => {

  return loading
  ? <SkeletonText mt={1} noOfLines={10} spacing='6' skeletonHeight='2' />
  : (
    <>
      <Heading
        color='red.400'
        fontSize={16}
        fontWeight='bold'
        mb={4}
      >
        CATEGORIES
      </Heading>
      <VStack
        align='stretch'
      >
        {categories.map((c) => (
          <Link
            key={c.idCategory}
            _hover={{ textDecoration: 'none' }}
            px={2}
            py={1}
            borderRadius={5}
            {...(selected.strCategory == c.strCategory && selectedPropsStyle)}
            onClick={() => onClick(c)}
          >
            { c.strCategory }
          </Link>
        ))}
      </VStack>
    </>
  );
};

const selectedPropsStyle = {
  bgColor: 'red.400',
  color: 'white',
  fontWeight: 'bold'
};

export default SideNav;
