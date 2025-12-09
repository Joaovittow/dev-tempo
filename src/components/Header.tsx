import CitySearchModal from "@/components/CitySearchModal";
import { headerStyles } from "@/styles/header.styles";
import Ionicons from '@expo/vector-icons/Ionicons';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface HeaderProps {
    onSelectCity?: (lat: number, lon: number, name: string) => void;
    showSearch?: boolean;
}

export default function Header({ onSelectCity, showSearch = true }: HeaderProps) {
    const [searchModalVisible, setSearchModalVisible] = useState(false);

    const handleSelectCity = (lat: number, lon: number, name: string) => {
        if (onSelectCity) {
            onSelectCity(lat, lon, name);
        }
    };

    return (
        <View>
            <View style={headerStyles.header}>
                <Text style={headerStyles.title}>⛅ Clima App</Text>

                <View style={headerStyles.headerActions}>
                    {showSearch && (
                        <TouchableOpacity onPress={() => setSearchModalVisible(true)}>
                            <Ionicons name="search-outline" size={24} color="black" />
                        </TouchableOpacity>
                    )}

                    <TouchableOpacity>
                        <SimpleLineIcons name="menu" size={24} color="black" />
                    </TouchableOpacity>
                </View>
            </View>

            <CitySearchModal
                isVisible={searchModalVisible}
                onClose={() => setSearchModalVisible(false)}
                onSelectCity={handleSelectCity}
            />
        </View>
    );
}
