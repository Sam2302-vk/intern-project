import {
  Box,
  Button,
  Input,
  FormControl,
  FormLabel,
  FormErrorMessage,
  Heading,
  VStack
} from "@chakra-ui/react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";

interface FormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export default function Register() {
  const navigate = useNavigate();

  const formik = useFormik<FormValues>({
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      email: Yup.string()
        .email("Invalid email")
        .required("Email is required"),
      password: Yup.string()
        .min(6, "Minimum 6 characters")
        .required("Password required"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Confirm your password")
    }),
    onSubmit: () => {
      navigate("/expense"); 
      console.log("Registered succssfully");
    }
  });

  return (
    <Box maxW="400px" mx="auto" mt="80px" p="6" shadow="md" borderRadius="lg"  backdropFilter="blur(10px)" transition="0.3s" _hover={{transform:"scale(1.02)"}}>
      <Heading mb="6" textAlign="center">
        Register
      </Heading>

      <form onSubmit={formik.handleSubmit}>
        <VStack spacing={4}>

          <FormControl isInvalid={!!formik.errors.name && formik.touched.name}>
            <FormLabel>Name</FormLabel>
            <Input 
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur} 

            />
            <FormErrorMessage>{formik.errors.name}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={!!formik.errors.email && formik.touched.email}>
            <FormLabel>Email</FormLabel>
            <Input
              type="email"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            <FormErrorMessage>{formik.errors.email}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={!!formik.errors.password && formik.touched.password}>
            <FormLabel>Password</FormLabel>
            <Input
              type="password"
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            <FormErrorMessage>{formik.errors.password}</FormErrorMessage>
          </FormControl>

          <FormControl
            isInvalid={
              !!formik.errors.confirmPassword &&
              formik.touched.confirmPassword
            }
          >
            <FormLabel>Confirm Password</FormLabel>
            <Input
              type="password"
              name="confirmPassword"
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            <FormErrorMessage>
              {formik.errors.confirmPassword}
            </FormErrorMessage>
          </FormControl>

          <Button type="submit" colorScheme="gray" width="full">
            Submit
          </Button>

        </VStack>
      </form>
    </Box>
  );
}
