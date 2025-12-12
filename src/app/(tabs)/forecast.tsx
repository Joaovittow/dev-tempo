import ForecastChart from "@/components/ForecastChart";
import Header from "@/components/Header";
import SegmentedControl from "@/components/SegmentedControl";
import { useLocation } from "@/hooks/useLocation";
import { getForecastByCoords } from "@/services/weatherService";
import { forecastStyles } from "@/styles/forecast.styles";
import { ForecastItem } from "@/types/weather";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, RefreshControl, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Forecast() {
    const [refreshing, setRefreshing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [forecastData, setForecastData] = useState<ForecastItem[]>([]);
    const [mode, setMode] = useState<'hourly' | 'daily'>('daily');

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
        } else {
            setForecastData(result.data.list);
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
        <SafeAreaView style={forecastStyles.safeArea}>
            <Header showSearch={true} onSelectCity={handleSelectCity} />
            <ScrollView
                contentContainerStyle={forecastStyles.container}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#4A90E2"]} />
                }
            >
                <SegmentedControl
                    values={['Diário', 'De hora em hora']}
                    selectedIndex={mode === 'daily' ? 0 : 1}
                    onChange={(index) => setMode(index === 0 ? 'daily' : 'hourly')}
                />

                {loading && !refreshing ? (
                    <ActivityIndicator size="large" color="#4A90E2" style={{ marginTop: 50 }} />
                ) : forecastData.length > 0 ? (
                    <ForecastChart data={forecastData} mode={mode} />
                ) : (
                    <View style={forecastStyles.placeholderContainer}>
                        {!loading && <Text style={forecastStyles.text}>Nenhum dado disponível</Text>}
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}
