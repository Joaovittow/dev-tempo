import { StyleSheet } from "react-native";
import { colors, spacing, typography } from "./colors";


export const forecastStyles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.background,
        padding: spacing.sm,
    },
    container: {
        flex: 1,
    },
    text: {
        ...typography.body,
        color: colors.text,
    }
});