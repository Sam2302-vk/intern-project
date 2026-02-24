import {
  Box,
  Button,
  Heading,
  Input,
  VStack,
  Text,
  HStack
} from "@chakra-ui/react";
import { useState } from "react";

interface Expense {
  id: number;
  title: string;
  amount: number;
  
}

export default function ExpenseList() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState<Expense[]>([]);

  const addExpense = () => {
    if (!title || !amount) return;

    const newExpense: Expense = {
      id: Date.now(),
      title,
      amount: Number(amount)
    };

    setExpenses([...expenses, newExpense]);
    setTitle("");
    setAmount("");
  };

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <Box maxW="500px" mx="auto" mt="60px" p="6" shadow="md" borderRadius="lg">
      <Heading mb="6" textAlign="center">
        Expense Tracker
      </Heading>

      <VStack spacing={4}>
        <Input
          placeholder="Expense Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <Input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <Button colorScheme="blue" onClick={addExpense} width="full">
          Add Expense
        </Button>

        {expenses.map((expense) => (
          <HStack key={expense.id} justify="space-between" w="100%">
            <Text>
              {expense.title} - ₹{expense.amount}
            </Text>
          </HStack>
        ))}

        <Heading size="md">Total: ₹{total}</Heading>
      </VStack>
    </Box>
  );
}
