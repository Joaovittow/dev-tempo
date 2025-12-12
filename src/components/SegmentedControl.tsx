import { SegmentedControlStyles } from "@/styles/segmentControl.styles";
import { Text, TouchableOpacity, View } from "react-native";

interface SegmentedControlProps {
    values: string[];
    selectedIndex: number;
    onChange: (index: number) => void;
}

export default function SegmentedControl({ values, selectedIndex, onChange }: SegmentedControlProps) {
    return (
        <View style={SegmentedControlStyles.container}>
            {values.map((value, index) => {
                const isSelected = selectedIndex === index;
                return (
                    <TouchableOpacity
                        key={index}
                        style={[SegmentedControlStyles.segment, isSelected && SegmentedControlStyles.selectedSegment]}
                        onPress={() => onChange(index)}
                    >
                        <Text style={[SegmentedControlStyles.text, isSelected && SegmentedControlStyles.selectedText]}>{value}</Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}

