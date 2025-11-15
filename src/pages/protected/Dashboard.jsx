// src/pages/protected/Dashboard.jsx
import React, { useState } from 'react';
import {
  Box,
  Flex,
  Heading,
  SimpleGrid,
  Stack,
  Text,
  Button,
  Badge,
  Input,
  Image,
  useColorModeValue,
} from '@chakra-ui/react';
import { useAuth } from '../../context/AuthContext';
import { Home, Plus, Search, MapPin, TrendingUp, Mail, Bed, Square } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { user } = useAuth();
  if (!user) return null;

  return user.role === 'BROKER' ? <BrokerDashboard user={user} /> : <UserDashboard user={user} />;
}

// ---------- USER DASHBOARD ----------
function UserDashboard({ user }) {
  const navigate = useNavigate();
  const [savedSearches] = useState([
    {
      id: 1,
      location: 'Hammarbysjöstad',
      minPrice: 3000000,
      maxPrice: 5000000,
      rooms: '3-4',
      minSize: 70,
      matches: 12,
      created: '2 days ago',
    },
    {
      id: 2,
      location: 'Södermalm',
      minPrice: 4000000,
      maxPrice: 6000000,
      rooms: '2-3',
      minSize: 60,
      matches: 8,
      created: '1 week ago',
    },
  ]);

  return (
    <Box
      ml={{ base: 0, md: 50 }} // matches sidebar
      mt="14" // below navbar
      px={{ base: 4, md: 6 }}
      pb={10}
    >
      <Heading size="lg" mb={2}>
        Ditt drömhem
      </Heading>
      <Text mb={6}>Skapa sökprofiler med dina kriterier och få matchningar från mäklare.</Text>

      {/* Create New Search */}
      <Box
        mb={8}
        p={6}
        bg={useColorModeValue('blue.50', 'blue.700')}
        rounded="md"
        cursor="pointer"
        _hover={{ bg: useColorModeValue('blue.100', 'blue.600') }}
        onClick={() => navigate('/searchprofiles')}
        textAlign="center"
      >
        <Plus size={32} />
        <Heading size="md" mt={2} mb={2} color={useColorModeValue('blue.600', 'white')}>
          Skapa Ny Sökprofil
        </Heading>
        <Text mb={4} color={useColorModeValue('gray.700', 'gray.200')}>
          Definiera ditt drömhem och låt mäklare hitta dig
        </Text>
        <Button colorScheme="blue">Starta Sökprofil</Button>
      </Box>

      {/* Saved Searches */}
      <Heading size="md" mb={4}>
        Aktiva Sökprofiler
      </Heading>
      <Stack spacing={4}>
        {savedSearches.map((search) => (
          <Box
            key={search.id}
            borderWidth="1px"
            borderRadius="md"
            p={4}
            _hover={{ shadow: 'md' }}
          >
            <Flex justify="space-between" mb={2}>
              <Flex align="center" gap={2}>
                <MapPin size={16} />
                <Text fontWeight="bold">{search.location}</Text>
              </Flex>
              <Badge colorScheme="green">{search.matches} matches</Badge>
            </Flex>
            <Flex mb={2} gap={4} fontSize="sm">
              <Flex align="center" gap={1}>
                <Bed size={14} />
                <Text>{search.rooms} rum</Text>
              </Flex>
              <Flex align="center" gap={1}>
                <Square size={14} />
                <Text>{search.minSize}+ m²</Text>
              </Flex>
              <Text>
                Budget: {(search.minPrice / 1000000).toFixed(1)}M -{' '}
                {(search.maxPrice / 1000000).toFixed(1)}M kr
              </Text>
            </Flex>
            <Flex gap={2}>
              <Button size="sm" colorScheme="blue">
                Visa matchningar
              </Button>
              <Button size="sm" variant="outline">
                Redigera
              </Button>
            </Flex>
          </Box>
        ))}
      </Stack>
    </Box>
  );
}

// ---------- BROKER DASHBOARD ----------
function BrokerDashboard({ user }) {
  const navigate = useNavigate();
  const [myListings] = useState([
    {
      id: 1,
      address: 'Hammarbyterrassen 15',
      area: 'Hammarbysjöstad',
      price: 4500000,
      rooms: 3,
      size: 85,
      matches: 15,
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
    },
    {
      id: 2,
      address: 'Södra Allégatan 8',
      area: 'Södermalm',
      price: 5200000,
      rooms: 4,
      size: 95,
      matches: 12,
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
    },
  ]);

  const [potentialMatches] = useState([
    {
      id: 1,
      searcherName: 'Anna S.',
      location: 'Hammarbysjöstad',
      budget: '3M - 5M kr',
      matchPercentage: 95,
      criteria: '3 rooms, 70+ m², near water',
    },
    {
      id: 2,
      searcherName: 'Erik L.',
      location: 'Hammarbysjöstad or Södermalm',
      budget: '4M - 6M kr',
      matchPercentage: 88,
      criteria: '3-4 rooms, balcony, modern',
    },
  ]);

  const getMatchColor = (percentage) => {
    if (percentage >= 90) return 'green';
    if (percentage >= 75) return 'blue';
    return 'orange';
  };

  return (
    <Box
      ml={{ base: 0, md: 50 }}
      mt="14"
      px={{ base: 4, md: 6 }}
      pb={10}
    >
      <Heading size="lg" mb={2}>
        Agent Dashboard
      </Heading>
      <Text mb={6}>
        Hantera dina annonser och hitta matchningar med seriösa sökare
      </Text>

      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
        {/* Listings */}
        <Stack spacing={4}>
          <Box
            border="2px dashed"
            borderColor="gray.300"
            rounded="md"
            py={8}
            textAlign="center"
            cursor="pointer"
            _hover={{ borderColor: 'blue.500' }}
            onClick={() => navigate('/create-listing')}
          >
            <Plus size={32} />
            <Heading size="md" mt={2} mb={2}>
              Lägg till ny annons
            </Heading>
            <Text mb={4}>Lista en bostad för att hitta matchande sökare</Text>
            <Button size="sm" colorScheme="blue">
              Skapa Annons
            </Button>
          </Box>

          {myListings.map((listing) => (
            <Box key={listing.id} borderWidth="1px" borderRadius="md" overflow="hidden" _hover={{ shadow: 'md' }}>
              <Image src={listing.image} alt={listing.address} h={48} w="full" objectFit="cover" />
              <Box p={4}>
                <Flex justify="space-between" mb={2}>
                  <Box>
                    <Text fontWeight="bold">{listing.address}</Text>
                    <Flex align="center" gap={1} fontSize="sm">
                      <MapPin size={14} />
                      <Text>{listing.area}</Text>
                    </Flex>
                  </Box>
                  <Badge colorScheme={getMatchColor(95)}>{listing.matches} matches</Badge>
                </Flex>
                <Flex gap={4} fontSize="sm" mb={4}>
                  <Text>{listing.rooms} rum</Text>
                  <Text>•</Text>
                  <Text>{listing.size} m²</Text>
                  <Text>•</Text>
                  <Text fontWeight="bold">{(listing.price / 1000000).toFixed(1)}M kr</Text>
                </Flex>
                <Flex gap={2}>
                  <Button size="sm" colorScheme="blue">
                    Visa matchningar
                  </Button>
                  <Button size="sm" variant="outline">
                    Redigera
                  </Button>
                </Flex>
              </Box>
            </Box>
          ))}
        </Stack>

        {/* Potential Matches */}
        <Stack spacing={4}>
          <Box p={4} borderWidth="1px" borderRadius="md">
            <Heading size="md" mb={2}>Sökare per område</Heading>
            <Input placeholder="Sök område" mb={3} />
            <Button w="full" mb={2} colorScheme="blue">
              Sök Sökare
            </Button>
          </Box>

          <Box p={4} borderWidth="1px" borderRadius="md">
            <Heading size="md" mb={4}>Top Matchningar</Heading>
            <Stack spacing={3}>
              {potentialMatches.map((match) => (
                <Box
                  key={match.id}
                  p={3}
                  borderWidth="1px"
                  borderRadius="md"
                  _hover={{ bg: useColorModeValue('gray.50', 'gray.700') }}
                >
                  <Flex justify="space-between" mb={1}>
                    <Box>
                      <Text fontWeight="bold">{match.searcherName}</Text>
                      <Text fontSize="sm">{match.location}</Text>
                    </Box>
                    <Badge colorScheme={getMatchColor(match.matchPercentage)}>
                      {match.matchPercentage}%
                    </Badge>
                  </Flex>
                  <Text fontSize="sm" mb={1}>{match.criteria}</Text>
                  <Text fontSize="sm" fontWeight="bold" mb={2}>{match.budget}</Text>
                  <Button size="sm" w="full" variant="outline" leftIcon={<Mail size={14} />}>
                    Kontakta
                  </Button>
                </Box>
              ))}
            </Stack>
          </Box>
        </Stack>
      </SimpleGrid>
    </Box>
  );
}
