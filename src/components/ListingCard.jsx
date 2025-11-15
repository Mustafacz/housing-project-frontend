// src/components/ListingCard.jsx
import React, { Fragment } from 'react';
import {
  chakra,
  Box,
  Stack,
  Flex,
  Text,
  Image,
  HStack
} from '@chakra-ui/react';
import { AiOutlineHeart, AiOutlineExclamationCircle } from 'react-icons/ai';
import { BsTelephoneX } from 'react-icons/bs';

const ListingCard = ({ listing }) => {
  return (
    <Stack
      spacing={{ base: 0, md: 4 }}
      direction={{ base: 'column', md: 'row' }}
      border="1px solid"
      borderColor="gray.300"
      p={2}
      rounded="md"
      w="100%"
      overflow="hidden"
      pos="relative"
    >
      {listing.isFeatured && (
        <Flex
          alignItems="center"
          p={1}
          bg="red.400"
          pos="absolute"
          fontSize="xs"
          fontWeight="500"
          color="white"
          top={0}
          left={0}
        >
          <Text>FEATURED</Text> &nbsp;
          <chakra.span as={AiOutlineExclamationCircle} h={4} w={4} />
        </Flex>
      )}
      <Image
        rounded="md"
        w={{ base: '100%', md: '18rem' }}
        h="auto"
        objectFit="cover"
        src={listing.image}
        alt={listing.title}
      />
      <Stack direction="column" spacing={2} w="100%" mt={{ base: '5px !important', sm: 0 }}>
        <Flex justifyContent="space-between">
          <chakra.h3 fontSize={{ base: 'lg', md: 'xl' }} fontWeight="bold">
            {listing.title}
          </chakra.h3>
          <chakra.h3 fontSize={{ base: 'lg', md: 'xl' }} fontWeight="bold">
            {listing.price}
          </chakra.h3>
        </Flex>
        <Text fontSize="lg" fontWeight="500">{listing.location}</Text>
        <Flex alignItems="center" color="gray.500">
          {listing.detail?.map((d, i) => (
            <Fragment key={i}>
              <Text fontSize={{ base: 'sm', sm: 'md' }}>{d}</Text>
              {listing.detail.length - 1 !== i && <chakra.span mx={2}>|</chakra.span>}
            </Fragment>
          ))}
        </Flex>
        <Flex justifyContent="space-between" mt={2}>
          <Text fontSize="sm">Updated {listing.updated_at}</Text>
          <HStack spacing={2}>
            <IconButton>
              <chakra.span as={AiOutlineHeart} w={4} h={4} />
            </IconButton>
            <IconButton bg="green.500" color="white">
              <chakra.span as={BsTelephoneX} w={4} h={4} />
              <Text fontSize="sm">Show Phone</Text>
            </IconButton>
          </HStack>
        </Flex>
      </Stack>
    </Stack>
  );
};

const IconButton = ({ children, ...props }) => (
  <HStack
    cursor="pointer"
    border="1px solid"
    borderColor="gray.300"
    px={2}
    py="0.15rem"
    alignItems="center"
    rounded="sm"
    spacing={2}
    {...props}
  >
    {children}
  </HStack>
);

export default ListingCard;
