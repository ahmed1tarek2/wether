import {
  Box,
  Button,
  HStack,
  Image,
  Text,
  Menu,
  Portal,
} from "@chakra-ui/react";
import React from "react";

function Navebar() {
  return (
    <Box px={{ base: 5, md: 10 }} py={{ base: 5, md: 7 }}>
      <HStack justify="space-between" align="center">
        {/* Logo + Title */}
        <Image src="assets/images/logo.svg" />

        {/* Units Menu */}
        <Menu.Root>
          <Menu.Trigger asChild>
            <Button
              bg="rgba(255, 255, 255, 0.06)"
              border="1px solid"
              borderColor="whiteAlpha.150"
              borderRadius="lg"
              px={3}
              py={2}
              size="sm"
            >
              <HStack spacing={2}>
                <Image src="assets/images/icon-units.svg" />
                <Text color="white" fontWeight="medium" fontSize="sm">
                  Units
                </Text>
              </HStack>
            </Button>
          </Menu.Trigger>

          <Portal>
            <Menu.Positioner>
              <Menu.Content
                bg="#12122b"
                border="1px solid"
                borderColor="whiteAlpha.200"
                borderRadius="lg"
                py={2}
                minW="220px"
                boxShadow="0 10px 30px rgba(0,0,0,0.5)"
              >
                <Menu.Item
                  value="switch"
                  color="white"
                  fontWeight="semibold"
                  fontSize="sm"
                  px={4}
                  py={2}
                >
                  Switch to Imperial
                </Menu.Item>

                <Text color="whiteAlpha.500" fontSize="xs" px={4} pt={3} pb={1}>
                  Temperature
                </Text>
                <Menu.Item
                  value="celsius"
                  color="white"
                  fontSize="sm"
                  px={4}
                  py={2}
                >
                  <HStack justify="space-between" w="100%">
                    <Text>Celsius (°C)</Text>
                  </HStack>
                </Menu.Item>
                <Menu.Item
                  value="fahrenheit"
                  color="white"
                  fontSize="sm"
                  px={4}
                  py={2}
                >
                  Fahrenheit (°F)
                </Menu.Item>

                <Text color="whiteAlpha.500" fontSize="xs" px={4} pt={3} pb={1}>
                  Wind Speed
                </Text>
                <Menu.Item
                  value="kmh"
                  color="white"
                  fontSize="sm"
                  px={4}
                  py={2}
                >
                  <HStack justify="space-between" w="100%">
                    <Text>km/h</Text>
                  </HStack>
                </Menu.Item>
                <Menu.Item
                  value="mph"
                  color="white"
                  fontSize="sm"
                  px={4}
                  py={2}
                >
                  mph
                </Menu.Item>
              </Menu.Content>
            </Menu.Positioner>
          </Portal>
        </Menu.Root>
      </HStack>
    </Box>
  );
}

export default Navebar;
