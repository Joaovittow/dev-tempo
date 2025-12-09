import Header from "@/components/Header";
import { useLocation } from "@/hooks/useLocation";
import { getForecastByCoords } from "@/services/weatherService";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, RefreshControl, ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Forecast() {
    const [refreshing, setRefreshing] = useState(false);
    const [loading, setLoading] = useState(false);
    const { getCurrentLocation } = useLocation();

    const handleSelectCity = (lat: number, lon: number, name: string) => {
        // Here we would fetch forecast for the selected city
        // For now, let's just simulate the refresh/loading interaction as requested 
        // to keep the "Forecast Chart" text context.
        loadForecast(lat, lon);
    };

    const loadForecast = async (lat: number, lon: number) => {
        setLoading(true);
        // Call the service we just created, even if we don't display detailed data yet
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

    // Initial load
    useEffect(() => {
        onRefresh();
    }, []);

    return (
        <SafeAreaView style={styles.safeArea}>
            <Header showSearch={true} onSelectCity={handleSelectCity} />
            <ScrollView
                contentContainerStyle={styles.container}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#4A90E2"]} />
                }
            >
                {loading && !refreshing ? (
                    <ActivityIndicator size="large" color="#4A90E2" />
                ) : (
                    <Text style={styles.text}>Gráfico de Previsão</Text>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    container: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    text: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    }
});
