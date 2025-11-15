// src/components/DashboardHero.jsx
import React from 'react';
import { Box, Stack, Text, chakra, useColorModeValue } from '@chakra-ui/react';

export default function DashboardHero({ userName }) {
  const overlayGradient = useColorModeValue(
    'linear-gradient(rgba(255,255,255,0.7), rgba(255,255,255,0.3))',
    'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.3))'
  );

  const bgImageUrl = 'https://cdn.pixabay.com/photo/2020/05/25/19/32/facade-5220194_960_720.jpg';

  return (
    <Box
      w="full"
      minH={{ md: '300px' }}
      bgImage={`url(${bgImageUrl})`}
      bgSize="cover"
      bgPos="center"
      rounded="md"
      p={{ base: 5, md: 10 }}
      position="relative"
    >
      <Box
        position="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
        bg={overlayGradient}
        rounded="md"
      />
      <Stack spacing={4} maxW="550px" position="relative" zIndex={1}>
        <chakra.h1
          fontSize={{ base: '3xl', md: '5xl' }}
          lineHeight={1.2}
          fontWeight="bold"
          color={useColorModeValue('black', 'blue.300')}
        >
          Välkommen tillbaka, {userName}!
        </chakra.h1>
        <Text fontSize="lg" color={useColorModeValue('gray.600', 'gray.300')}>
          Låt oss komma igång med dina sökprofiler och matchningar.
        </Text>
      </Stack>
    </Box>
  );
}

