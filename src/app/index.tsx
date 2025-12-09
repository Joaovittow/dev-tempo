import SearchBar from "@/components/SearchBar";
import { useLocation } from "@/hooks/useLocation";
import { getCurrentWeatherByCoords } from "@/services/weatherService";
import { homeStyles } from "@/styles/home.styles";
import { useRouter } from "expo-router";
import { ActivityIndicator, Alert, ScrollView, StatusBar, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
    const router = useRouter();
    const { getCurrentLocation, loading } = useLocation();

    const handleSearch = (cityName: string) => {
        router.push({
            pathname: '/details',
            params: { cityName }
        })
    }

    const handleLocation = async () => {
        const locationResult = await getCurrentLocation();

        if (!locationResult.success) {
            Alert.alert(locationResult.error);
        } else {
            const { latitude, longitude } = locationResult.coordinates
            const weatherResult = await getCurrentWeatherByCoords(latitude, longitude);
            if (!weatherResult.success) {
                Alert.alert(weatherResult.error);
            } else {

                router.push({
                    pathname: '/details',
                    params: { cityName: weatherResult.data.name }
                })
            }
        }

    }

    return (
        <SafeAreaView style={homeStyles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />

            <ScrollView style={homeStyles.container} >
                <View style={homeStyles.header}>
                    <Text style={homeStyles.title}>⛅ Clima App</Text>
                    <Text style={homeStyles.subtitle}>Busque o clima em qualquer cidade do mundo!</Text>
                </View>

                <SearchBar onSearch={handleSearch} />

                <TouchableOpacity onPress={handleLocation} style={homeStyles.gpsButton} >
                    {loading ? <ActivityIndicator color="#fff" size={"small"} /> :
                        <Text style={homeStyles.gpsButtonText}>Usar minha localização</Text>}
                </TouchableOpacity>

                <View style={homeStyles.emptyContainer}>
                    <Text style={homeStyles.emptyText}>🌎 Digite o nome de uma cidade acima para começar</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}