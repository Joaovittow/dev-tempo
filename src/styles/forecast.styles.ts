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
        alignItems: 'center',
    },
    text: {
        ...typography.body,
        color: colors.text,
    },
    placeholderContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
});