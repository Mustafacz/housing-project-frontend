import { useEffect, useState } from "react";
import { Heading, VStack, Text, Input, Button } from "@chakra-ui/react";
import { useAuth } from "../../context/AuthContext";
import * as messageApi from "../../api/messageApi";

export default function Messages() {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [receiverId, setReceiverId] = useState("");
  const [content, setContent] = useState("");

  const fetchMessages = async () => {
    const data = await messageApi.getMessagesForUser(user.id);
    setMessages(data);
  };

  const sendMessage = async () => {
    if (!receiverId || !content) return;
    await messageApi.sendMessage({
      senderId: user.id,
      receiverId: Number(receiverId),
      content,
    });
    setReceiverId("");
    setContent("");
    fetchMessages();
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  return (
    <VStack align="start" spacing={4}>
      <Heading>Messages</Heading>
      <Input
        placeholder="Receiver ID"
        value={receiverId}
        onChange={(e) => setReceiverId(e.target.value)}
      />
      <Input
        placeholder="Message Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <Button colorScheme="teal" onClick={sendMessage}>Send Message</Button>

      <Heading size="md" mt={6}>Your Messages</Heading>
      {messages.map((m) => (
        <Text key={m.id}>
          From: {m.senderUserId} — {m.content}
        </Text>
      ))}
    </VStack>
  );
}
