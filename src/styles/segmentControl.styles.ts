import { StyleSheet } from "react-native";
import { colors, spacing } from "./colors";

export const SegmentedControlStyles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: colors.cardBackground, 
        borderRadius: 25,
        padding: spacing.xs,
        marginVertical: spacing.lg,
        height: 50,
        width: '100%',
        maxWidth: 350,
        borderWidth: 1,
        borderColor: colors.border,
    },
    segment: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 25,
    },
    selectedSegment: {
        backgroundColor: colors.primary, 
    },
    text: {
        color: colors.textSecondary,
        fontSize: 16,
        fontWeight: '500',
    },
    selectedText: {
        fontWeight: '500',
        color: '#FFFFFF',
    },
});
