import { StyleSheet } from "react-native";
import { colors, spacing, typography } from "./colors";

export const headerStyles = StyleSheet.create({
    header: {
        paddingTop: spacing.xl,
        paddingBottom: spacing.md,
        paddingHorizontal: spacing.md,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: colors.background, // Ensure background matches
    },
    headerActions: {
        flexDirection: 'row',
        gap: spacing.lg,
    },
    title: {
        ...typography.title,
        color: colors.text,
        textAlign: 'center',
    },
});
