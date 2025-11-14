import {
  FormControl,
  FormLabel,
  Input,
  Stack,
  Button,
  Heading,
  useColorModeValue,
  VStack,
  Checkbox,
  Link,
  Image,
  Flex,
  Text
} from '@chakra-ui/react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const bg = useColorModeValue('white', 'gray.700');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const loggedInUser = await login(email, password);

      if (!loggedInUser) {
        throw new Error("Invalid login");
      }

      // Redirect based on role
      if (loggedInUser.role === "USER") {
        navigate("/dashboard");
      } else if (loggedInUser.role === "BROKER") {
        navigate("/dashboard");
      } else {
        navigate("/dashboard");
      }

    } catch (err) {
      setError("Fel email eller lösenord.");
    }

    setLoading(false);
  };

  return (
    <Stack minH="100vh" direction={{ base: 'column-reverse', md: 'row' }}>
      <Flex flex={1}>
        <Image alt="Cover image" objectFit="cover" src="https://bit.ly/2k1H1t6" />
      </Flex>

      <Flex p={8} flex={1} align="center" justifyContent="center">
        <Stack spacing={4} w="100%">
          <Stack align="center">
            <Heading fontSize="2xl">Sign in to your account</Heading>
          </Stack>

          <VStack
            as="form"
            spacing={6}
            bg={bg}
            rounded="lg"
            boxShadow="lg"
            p={{ base: 5, sm: 10 }}
            onSubmit={handleSubmit}
          >
            {error && (
              <Text color="red.500" fontWeight="medium">
                {error}
              </Text>
            )}

            <VStack spacing={4} w="100%">
              <FormControl id="email">
                <FormLabel>Email</FormLabel>
                <Input
                  rounded="md"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </FormControl>

              <FormControl id="password">
                <FormLabel>Password</FormLabel>
                <Input
                  rounded="md"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </FormControl>
            </VStack>

            <VStack w="100%">
              <Stack direction="row" justifyContent="space-between" w="100%">
                <Checkbox colorScheme="green" size="md">
                  Remember me
                </Checkbox>
                <Link>Forgot password?</Link>
              </Stack>

              <Button
                bg="green.300"
                color="white"
                _hover={{ bg: 'green.500' }}
                rounded="md"
                w="100%"
                type="submit"
                isLoading={loading}
              >
                Sign in
              </Button>
            </VStack>
          </VStack>
        </Stack>
      </Flex>
    </Stack>
  );
}
