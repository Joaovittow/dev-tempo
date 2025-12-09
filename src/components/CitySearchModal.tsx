import { CitySuggestion, getCitySuggestions } from "@/services/weatherService";
import { citySearchModalStyles } from "@/styles/citySearchModal.styles";
import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Modal, Text, TextInput, TouchableOpacity, View } from "react-native";

interface CitySearchModalProps {
    isVisible: boolean;
    onClose: () => void;
    onSelectCity: (lat: number, lon: number, name: string) => void;
}

export default function CitySearchModal({ isVisible, onClose, onSelectCity }: CitySearchModalProps) {
    const [query, setQuery] = useState('');
    const [suggestions, setSuggestions] = useState<CitySuggestion[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchSuggestions = async () => {
            if (query.trim().length < 3) {
                setSuggestions([]);
                return;
            }

            setLoading(true);
            const results = await getCitySuggestions(query);
            setSuggestions(results);
            setLoading(false);
        };

        const timeoutId = setTimeout(fetchSuggestions, 500); // Debounce
        return () => clearTimeout(timeoutId);
    }, [query]);

    const handleSelect = (item: CitySuggestion) => {
        onSelectCity(item.lat, item.lon, item.name);
        setQuery('');
        setSuggestions([]);
        onClose();
    };

    return (
        <Modal
            visible={isVisible}
            animationType="slide"
            transparent={true}
            onRequestClose={onClose}
        >
            <View style={citySearchModalStyles.modalContainer}>
                <View style={citySearchModalStyles.content}>
                    <View style={citySearchModalStyles.header}>
                        <Text style={citySearchModalStyles.title}>Buscar Cidade</Text>
                        <TouchableOpacity onPress={onClose} style={citySearchModalStyles.closeButton}>
                            <Ionicons name="close" size={24} color="#333" />
                        </TouchableOpacity>
                    </View>

                    <TextInput
                        style={citySearchModalStyles.input}
                        placeholder="Digite o nome da cidade..."
                        value={query}
                        onChangeText={setQuery}
                        autoFocus={true}
                    />

                    {loading ? (
                        <ActivityIndicator size="large" color="#4A90E2" style={citySearchModalStyles.loading} />
                    ) : (
                        <FlatList
                            data={suggestions}
                            keyExtractor={(item, index) => `${item.lat}-${item.lon}-${index}`}
                            renderItem={({ item }) => (
                                <TouchableOpacity style={citySearchModalStyles.item} onPress={() => handleSelect(item)}>
                                    <Text style={citySearchModalStyles.itemText}>
                                        {item.name}
                                    </Text>
                                    <Text style={citySearchModalStyles.itemSubtext}>
                                        {item.state ? `${item.state}, ` : ''}{item.country}
                                    </Text>
                                </TouchableOpacity>
                            )}
                            ListEmptyComponent={() => (
                                query.length >= 3 ? <Text style={citySearchModalStyles.emptyText}>Nenhuma cidade encontrada</Text> : null
                            )}
                        />
                    )}
                </View>
            </View>
        </Modal>
    );
}
