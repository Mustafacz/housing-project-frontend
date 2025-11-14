// src/pages/protected/Profile.jsx
import { useState, useEffect } from "react";
import { Box, Heading, Input, Button, VStack } from "@chakra-ui/react";
import { useAuth } from "../../context/AuthContext";
import * as userApi from "../../api/userApi";
import * as brokerApi from "../../api/brokerApi";

export default function Profile() {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    adress: "",
  });

  useEffect(() => {
    if (user) {
      setForm({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phoneNumber: user.phoneNumber || "",
        adress: user.adress || "",
      });
    }
  }, [user]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async () => {
    if (user.role === "USER") {
      const updated = await userApi.updateUser(user.id, form);
      setUser(updated);
    } else if (user.role === "BROKER") {
      const updated = await brokerApi.updateBroker(user.id, form);
      setUser(updated);
    }
    alert("Profile updated!");
  };

  return (
    <Box>
      <Heading mb={4}>My Profile</Heading>
      <VStack spacing={3} align="start">
        {Object.keys(form).map((key) => (
          <Input
            key={key}
            name={key}
            placeholder={key}
            value={form[key]}
            onChange={handleChange}
          />
        ))}
        <Button onClick={handleSave} colorScheme="teal">
          Save Changes
        </Button>
      </VStack>
    </Box>
  );
}
