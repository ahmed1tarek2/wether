import {
  Box,
  Flex,
  VStack,
  Text,
  HStack,
  Button,
  Combobox,
  Portal,
  useListCollection,
} from "@chakra-ui/react";
import HourlyTemp from "../components/HourlyTemp";
import DailyForecast from "../components/DailyForecast";
import StatsRow from "../components/StatsRow";
import MainWeatherCard from "../components/MainWeatherCard";
import { useGetGeo } from "../Api/Geographical/Geo";
import { useEffect, useState } from "react";
import { useGetTep } from "../Api/TempApi/Temp";

function Home() {
  const [name, setname] = useState("");
  const { data, isError, isLoading } = useGetGeo({ name });
  const [open, setOpen] = useState(false);
  const [chose, setChose] = useState(null);
  const {
    data: dataT,
    isError: isErrorT,
    isLoading: isLoadingT,
  } = useGetTep({
    longitude: chose?.longitude,
    latitude: chose?.latitude,
  });
  const { collection, set } = useListCollection({
    initialItems: [],
    itemToString: (item) => item.name,
    itemToValue: (item) => item.id,
  });

  // 🔑 ده الأهم: كل ما الداتا تيجي من الـ API، حدّث الـ collection
  useEffect(() => {
    if (data) {
      set(data);
    }
  }, [data, set]);

  return (
    <Box minH="100vh" width="100%">
      <Box px={6} display="flex" flexDirection="column" alignItems="center">
        <Text
          color="white"
          fontSize={{ base: "2xl", md: "4xl" }}
          fontWeight="bold"
          textAlign="center"
          mb={4}
        >
          How's the sky looking today?
        </Text>

        <HStack
          gap={3}
          width="100%"
          maxW="600px"
          justifyContent="center"
          mb={8}
        >
          <Combobox.Root
            open={open}
            onOpenChange={(e) => setOpen(e.open)}
            width="320px"
            color="#fff"
            collection={collection}
            inputValue={name}
            onInputValueChange={(e) => {
              const value = e.inputValue ?? "";
              setname(value);
              setOpen(value.length > 2);
            }}
          >
            <Combobox.Control>
              <Combobox.Input
                placeholder="Type to search"
                bgColor={"hsl(243, 27%, 20%)"}
                _placeholder={{ color: "#fff" }}
              />

              <Combobox.IndicatorGroup>
                <Combobox.ClearTrigger />
                <Combobox.Trigger />
              </Combobox.IndicatorGroup>
            </Combobox.Control>

            <Portal>
              <Combobox.Positioner>
                <Combobox.Content bgColor={"hsl(243, 27%, 20%)"} color={"#fff"}>
                  {collection.items.length === 0 && (
                    <Combobox.Empty>No items found</Combobox.Empty>
                  )}

                  {collection.items.map((item) => (
                    <Combobox.Item
                      item={item}
                      key={item.id}
                      onClick={() => setChose(item)}
                    >
                      {`${item.country} - ${item.name}`}
                      <Combobox.ItemIndicator />
                    </Combobox.Item>
                  ))}
                </Combobox.Content>
              </Combobox.Positioner>
            </Portal>
          </Combobox.Root>

          <Button
            bg="#5b5bf0"
            color="white"
            borderRadius="lg"
            px={5}
            py={2}
            fontSize="sm"
            _hover={{ bg: "#4a4ae0" }}
            flexShrink={0}
          >
            Search
          </Button>
        </HStack>

        <Flex
          width="100%"
          maxW="1100px"
          gap={6}
          align="flex-start"
          direction={{ base: "column", lg: "row" }}
        >
          <VStack flex="2" gap={6} width="100%" align="stretch">
            <MainWeatherCard />
            <StatsRow
              dataT={dataT}
              isErrorT={isErrorT}
              isLoadingT={isLoadingT}
            />
            <DailyForecast />
          </VStack>

          <Box flex="1" width="100%" maxW={{ base: "100%", lg: "340px" }}>
            <HourlyTemp />
          </Box>
        </Flex>
      </Box>
    </Box>
  );
}

export default Home;
