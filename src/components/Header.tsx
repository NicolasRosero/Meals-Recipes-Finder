import { Button, Container, Input, InputGroup, InputLeftElement } from "@chakra-ui/react";
import { useForm } from "react-hook-form";
import { IoMdSearch } from "react-icons/io";
import { SearchForm } from "../types";

type Props = {
  onSubmit: (data: SearchForm) => void;
};

const Header = ({ onSubmit }: Props) => {
  const placeholder = "Intenta con 'chicken' o 'beans'...";
  const { register, formState, handleSubmit } = useForm<SearchForm>();

  return (
    <Container maxW="3xl" mt="1">
      <form onSubmit={handleSubmit(onSubmit)}>
        <InputGroup>
          <InputLeftElement pointerEvents="none">
            <IoMdSearch color="gray" />
          </InputLeftElement>
          <Input
            type='text'
            placeholder={placeholder}
            isInvalid={!!formState.errors.search}
            marginRight='2'
            focusBorderColor={formState.errors.search ? "crimson" : ""}
            {...register('search', { required: true })}
          />
          <Button type="submit" bgColor='red.400' color='white'>
            Buscar
          </Button>
        </InputGroup>
      </form>
    </Container>
  );
};

export default Header;
