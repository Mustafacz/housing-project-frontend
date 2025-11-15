// src/pages/protected/SearchProfiles.jsx
import React, { useState } from 'react';
import { 
  Box, 
  Heading, 
  Input, 
  Select, 
  Textarea, 
  Checkbox, 
  Button, 
  VStack, 
  SimpleGrid, 
  FormControl, 
  FormLabel 
} from '@chakra-ui/react';
import { Home, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function SearchProfiles() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    location: "",
    minPrice: "",
    maxPrice: "",
    rooms: "",
    minSize: "",
    amenities: [],
    notes: ""
  });

  const amenitiesList = [
    "Balcony",
    "Elevator",
    "Near water",
    "Parking",
    "Modern kitchen",
    "Recently renovated",
    "Good public transport",
    "Near schools"
  ];

  const toggleAmenity = (amenity) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Search created:", formData);
    navigate('/user-dashboard');
  };

  return (
    <Box minH="100vh" bg="gray.50">
      {/* Main Content */}
      <Box maxW="3xl" mx="auto" px={4} py={8}>
        <Box mb={8}>
          <Heading size="lg" mb={2}>Create Your Dream Home Search</Heading>
          <Box color="gray.500">
            Define your criteria and we'll match you with relevant properties from real estate agents
          </Box>
        </Box>

        <Box as="form" onSubmit={handleSubmit}>
          <Box bg="white" shadow="md" rounded="md" p={6}>

            {/* Location */}
            <FormControl mb={4}>
              <FormLabel>Preferred Location(s)</FormLabel>
              <Input
                placeholder="e.g., Hammarbysjöstad, Södermalm"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                required
              />
              <Box fontSize="xs" color="gray.500" mt={1}>
                You can enter multiple locations separated by commas
              </Box>
            </FormControl>

            {/* Price Range */}
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} mb={4}>
              <FormControl>
                <FormLabel>Minimum Price (kr)</FormLabel>
                <Input
                  type="number"
                  placeholder="2000000"
                  value={formData.minPrice}
                  onChange={(e) => setFormData({...formData, minPrice: e.target.value})}
                  required
                />
              </FormControl>
              <FormControl>
                <FormLabel>Maximum Price (kr)</FormLabel>
                <Input
                  type="number"
                  placeholder="5000000"
                  value={formData.maxPrice}
                  onChange={(e) => setFormData({...formData, maxPrice: e.target.value})}
                  required
                />
              </FormControl>
            </SimpleGrid>

            {/* Rooms and Size */}
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} mb={4}>
              <FormControl>
                <FormLabel>Number of Rooms</FormLabel>
                <Select
                  placeholder="Select rooms"
                  value={formData.rooms}
                  onChange={(e) => setFormData({...formData, rooms: e.target.value})}
                >
                  <option value="1">1 room</option>
                  <option value="2">2 rooms</option>
                  <option value="3">3 rooms</option>
                  <option value="4">4 rooms</option>
                  <option value="5+">5+ rooms</option>
                </Select>
              </FormControl>
              <FormControl>
                <FormLabel>Minimum Size (m²)</FormLabel>
                <Input
                  type="number"
                  placeholder="60"
                  value={formData.minSize}
                  onChange={(e) => setFormData({...formData, minSize: e.target.value})}
                  required
                />
              </FormControl>
            </SimpleGrid>

            {/* Amenities */}
            <FormControl mb={4}>
              <FormLabel>Desired Amenities</FormLabel>
              <SimpleGrid columns={{ base: 1, md: 2 }} spacing={2}>
                {amenitiesList.map((amenity) => (
                  <Checkbox
                    key={amenity}
                    isChecked={formData.amenities.includes(amenity)}
                    onChange={() => toggleAmenity(amenity)}
                  >
                    {amenity}
                  </Checkbox>
                ))}
              </SimpleGrid>
            </FormControl>

            {/* Additional Notes */}
            <FormControl mb={4}>
              <FormLabel>Additional Notes (Optional)</FormLabel>
              <Textarea
                placeholder="Any other specific requirements or preferences..."
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                rows={4}
              />
            </FormControl>

            {/* Buttons */}
            <Box display="flex" gap={4} pt={4}>
              <Button colorScheme="blue" type="submit" flex={1}>
                Create Search
              </Button>
              <Button variant="outline" flex={1} onClick={() => navigate('/user-dashboard')}>
                Cancel
              </Button>
            </Box>

          </Box>
        </Box>
      </Box>
    </Box>
  );
}
