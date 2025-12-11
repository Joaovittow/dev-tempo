import Header from "@/components/Header";
import WeatherCard from "@/components/WeatherCard";
import { useLocation } from "@/hooks/useLocation";
import { getCurrentWeatherByCoords } from "@/services/weatherService";
import { homeStyles } from "@/styles/home.styles";
import { WeatherData } from "@/types/weather";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, RefreshControl, ScrollView, StatusBar, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
    const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
    const [loadingWeather, setLoadingWeather] = useState(false);
    const [refreshing, setRefreshing] = useState(false);

    const { getCurrentLocation, loading: loadingLocation } = useLocation();

    useEffect(() => {
        handleLocation();
    }, []);

    const handleLocation = async () => {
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
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#4A90E2"]} />
                }
            >
                <Header onSelectCity={handleSelectCity} />

                <View style={homeStyles.container}>
                    {isLoading ? (
                        <View style={{ alignItems: 'center' }}>
                            <ActivityIndicator size="large" color="#4A90E2" />
                            <Text style={{ marginTop: 10, color: '#666' }}>
                                {loadingLocation ? 'Obtendo localização...' : 'Buscando clima...'}
                            </Text>
                        </View>
                    ) : weatherData ? (
                        <View style={{ width: '100%' }}>
                            <WeatherCard weather={weatherData} />
                        </View>
                    ) : refreshing ? (
                        <View />
                    ) : (
                        <View style={homeStyles.emptyContainer}>
                            <TouchableOpacity onPress={handleLocation} style={homeStyles.gpsButton} >
                                <Text style={homeStyles.gpsButtonText}>Tentar Novamente</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}