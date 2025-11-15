// src/pages/protected/Profile.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Heading,
  Button,
  Input,
  Textarea,
  FormLabel,
  Avatar,
  Stack,
  Flex,
  Divider,
  SimpleGrid
} from "@chakra-ui/react";
import { useAuth } from "../../context/AuthContext";
import { Home, User, Mail, Phone, Building2, Save } from "lucide-react";
import * as userApi from "../../api/userApi";
import * as brokerApi from "../../api/brokerApi";

export default function Profile() {
  const navigate = useNavigate();
  const { user, setUser } = useAuth();
  const isAgent = user?.role === "BROKER";

  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    agencyName: "",
    licenseNumber: "",
    bio: ""
  });

  useEffect(() => {
    if (user) {
      setProfile({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        phone: user.phoneNumber || "",
        agencyName: isAgent ? user.agencyName || "" : "",
        licenseNumber: isAgent ? user.licenseNumber || "" : "",
        bio: user.bio || ""
      });
    }
  }, [user, isAgent]);

  const handleSave = async () => {
    try {
      if (isAgent) {
        const updated = await brokerApi.updateBroker(user.id, profile);
        setUser(updated);
      } else {
        const updated = await userApi.updateUser(user.id, profile);
        setUser(updated);
      }
      alert("Profile updated!");
    } catch (err) {
      console.error(err);
      alert("Error saving profile");
    }
  };

  const getInitials = () => `${profile.firstName?.[0] || ""}${profile.lastName?.[0] || ""}`;

  return (
    <Box minH="100vh" bg="gray.50" p={{ base: 4, md: 8 }}>
      {/* Header */}
      <Flex
        mb={6}
        justify="space-between"
        align="center"
        p={4}
        bg="white"
        borderRadius="md"
        shadow="sm"
      >
        <Flex align="center" gap={2}>
          <Home size={24} />
          <Heading size="md">HomeMatch</Heading>
        </Flex>
        <Button variant="outline" onClick={() => navigate(isAgent ? "/dashboard" : "/dashboard")}>
          Back to Dashboard
        </Button>
      </Flex>

      {/* Page Title */}
      <Box mb={6}>
        <Heading mb={2}>{isAgent ? "Agent Profile" : "Your Profile"}</Heading>
        <Box color="gray.600">
          Manage your {isAgent ? "professional details" : "personal information"}
        </Box>
      </Box>

      {/* Profile Card */}
      <Box bg="white" p={6} borderRadius="md" shadow="md">
        {/* Header */}
        <Flex mb={6} gap={6} align="center">
          <Avatar name={`${profile.firstName} ${profile.lastName}`} size="2xl">
            {getInitials()}
          </Avatar>
          <Box>
            <Heading size="lg">{profile.firstName} {profile.lastName}</Heading>
            <Box color="gray.600">{isAgent ? "Real Estate Agent" : "Home Searcher"}</Box>
          </Box>
        </Flex>

        <Stack spacing={6}>
          {/* Personal Info */}
          <Box>
            <Heading size="sm" mb={4} display="flex" alignItems="center" gap={2}>
              <User size={16} />
              Personal Information
            </Heading>
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
              <Box>
                <FormLabel>First Name</FormLabel>
                <Input value={profile.firstName} onChange={e => setProfile({ ...profile, firstName: e.target.value })} />
              </Box>
              <Box>
                <FormLabel>Last Name</FormLabel>
                <Input value={profile.lastName} onChange={e => setProfile({ ...profile, lastName: e.target.value })} />
              </Box>
              <Box>
                <FormLabel>Email</FormLabel>
                <Input type="email" value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })} />
              </Box>
              <Box>
                <FormLabel>Phone</FormLabel>
                <Input value={profile.phone} onChange={e => setProfile({ ...profile, phone: e.target.value })} />
              </Box>
            </SimpleGrid>
          </Box>

          {/* Agent-specific */}
          {isAgent && (
            <Box pt={4} borderTop="1px solid" borderColor="gray.200">
              <Heading size="sm" mb={4} display="flex" alignItems="center" gap={2}>
                <Building2 size={16} />
                Professional Information
              </Heading>
              <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
                <Box>
                  <FormLabel>Agency Name</FormLabel>
                  <Input value={profile.agencyName} onChange={e => setProfile({ ...profile, agencyName: e.target.value })} />
                </Box>
                <Box>
                  <FormLabel>License Number</FormLabel>
                  <Input value={profile.licenseNumber} onChange={e => setProfile({ ...profile, licenseNumber: e.target.value })} />
                </Box>
              </SimpleGrid>
            </Box>
          )}

          {/* Bio */}
          <Box pt={4} borderTop="1px solid" borderColor="gray.200">
            <FormLabel>{isAgent ? "Professional Bio" : "About Me"}</FormLabel>
            <Textarea
              rows={4}
              value={profile.bio}
              placeholder={isAgent ? "Tell potential clients about your experience..." : "Share a bit about yourself..."}
              onChange={e => setProfile({ ...profile, bio: e.target.value })}
            />
          </Box>

          {/* Save Button */}
          <Flex justify="flex-end">
            <Button colorScheme="blue" onClick={handleSave} leftIcon={<Save size={16} />}>
              Save Changes
            </Button>
          </Flex>
        </Stack>
      </Box>
    </Box>
  );
}
