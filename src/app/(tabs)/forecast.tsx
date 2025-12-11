import Header from "@/components/Header";
import { useLocation } from "@/hooks/useLocation";
import { getForecastByCoords } from "@/services/weatherService";
import { forecastStyles } from "@/styles/forecast.styles";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, RefreshControl, ScrollView, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Forecast() {
    const [refreshing, setRefreshing] = useState(false);
    const [loading, setLoading] = useState(false);
    const { getCurrentLocation } = useLocation();

    const handleSelectCity = (lat: number, lon: number, name: string) => {
        loadForecast(lat, lon);
    };

    const loadForecast = async (lat: number, lon: number) => {
        setLoading(true);
        const result = await getForecastByCoords(lat, lon);
        setLoading(false);

        if (!result.success) {
            Alert.alert("Erro", result.error);
        }
    };

    const onRefresh = async () => {
        setRefreshing(true);
        const locationResult = await getCurrentLocation();
        if (locationResult.success) {
            await loadForecast(locationResult.coordinates.latitude, locationResult.coordinates.longitude);
        } else {
            Alert.alert("Erro", locationResult.error);
        }
        setRefreshing(false);
    };

    useEffect(() => {
        onRefresh();
    }, []);

    return (
        <SafeAreaView style={forecastStyles.safeArea}>
            <ScrollView
                style={forecastStyles.container}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#4A90E2"]} />
                }
            >
                <Header showSearch={true} onSelectCity={handleSelectCity} />
                {loading && !refreshing ? (
                    <ActivityIndicator size="large" color="#4A90E2" />
                ) : (
                    <Text style={forecastStyles.text}>Gráfico de Previsão</Text>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}
