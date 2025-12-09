import CitySearchModal from "@/components/CitySearchModal";
import WeatherCard from "@/components/WeatherCard";
import { useLocation } from "@/hooks/useLocation";
import { getCurrentWeatherByCoords } from "@/services/weatherService";
import { homeStyles } from "@/styles/home.styles";
import { WeatherData } from "@/types/weather";
import Ionicons from '@expo/vector-icons/Ionicons';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, RefreshControl, ScrollView, StatusBar, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
    // State
    const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
    const [loadingWeather, setLoadingWeather] = useState(false);
    const [searchModalVisible, setSearchModalVisible] = useState(false);
    const [refreshing, setRefreshing] = useState(false);

    // Hooks
    const { getCurrentLocation, loading: loadingLocation } = useLocation();

    // Effects
    useEffect(() => {
        handleLocation();
    }, []);

    // Handlers
    const handleLocation = async () => {
        // Only clear data if NOT refreshing to avoid flash
        if (!refreshing) setWeatherData(null);

        const locationResult = await getCurrentLocation();

        if (!locationResult.success) {
            Alert.alert("Erro", locationResult.error);
        } else {
            await fetchWeather(locationResult.coordinates.latitude, locationResult.coordinates.longitude);
        }
    }

    const fetchWeather = async (lat: number, lon: number) => {
        setLoadingWeather(true);
        const weatherResult = await getCurrentWeatherByCoords(lat, lon);
        setLoadingWeather(false);

        if (!weatherResult.success) {
            Alert.alert("Erro", weatherResult.error);
        } else {
            setWeatherData(weatherResult.data);
        }
    }

    const onRefresh = async () => {
        setRefreshing(true);
        await handleLocation();
        setRefreshing(false);
    };

    const handleSelectCity = (lat: number, lon: number, name: string) => {
        fetchWeather(lat, lon);
    }

    const isLoading = (loadingLocation || loadingWeather) && !refreshing;

    return (
        <SafeAreaView style={homeStyles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />

            <ScrollView
                style={homeStyles.container}
                contentContainerStyle={{ flexGrow: 1 }}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#4A90E2"]} />
                }
            >
                <View style={homeStyles.header}>
                    <Text style={homeStyles.title}>⛅ Clima App</Text>

                    <View style={homeStyles.headerActions}>
                        <TouchableOpacity onPress={() => setSearchModalVisible(true)}>
                            <Ionicons name="search-outline" size={24} color="black" />
                        </TouchableOpacity>

                        <TouchableOpacity>
                            <SimpleLineIcons name="menu" size={24} color="black" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Main Content Area */}
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    {isLoading ? (
                        <View style={{ alignItems: 'center' }}>
                            <ActivityIndicator size="large" color="#4A90E2" />
                            <Text style={{ marginTop: 10, color: '#666' }}>
                                {loadingLocation ? 'Obtendo localização...' : 'Buscando clima...'}
                            </Text>
                        </View>
                    ) : weatherData ? (
                        <View style={{ width: '100%' }}>
                            {/* Reusing the styling/layout logic from WeatherCard, allowing it to stretch */}
                            <WeatherCard weather={weatherData} />
                        </View>
                    ) : refreshing ? (
                        // If refreshing and no data, show nothing to avoid UI glitch (RefreshControl is already visible)
                        <View />
                    ) : (
                        <View style={homeStyles.emptyContainer}>
                            <TouchableOpacity onPress={handleLocation} style={homeStyles.gpsButton} >
                                <Text style={homeStyles.gpsButtonText}>Tentar Novamente</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>

                <CitySearchModal
                    isVisible={searchModalVisible}
                    onClose={() => setSearchModalVisible(false)}
                    onSelectCity={handleSelectCity}
                />

            </ScrollView>
        </SafeAreaView>
    );
}