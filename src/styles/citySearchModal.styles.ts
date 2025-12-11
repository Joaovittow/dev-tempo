import { StyleSheet } from "react-native";
import { colors, spacing, typography } from "./colors";


export const citySearchModalStyles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    content: {
        backgroundColor: colors.background,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        height: '85%',
        padding: spacing.md,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.md,
    },
    title: {
        ...typography.subtitle,
        color: colors.text,
    },
    closeButton: {
        padding: spacing.xs,
    },
    input: {
        backgroundColor: colors.cardBackground,
        borderRadius: 10,
        padding: spacing.md,
        ...typography.body,
        marginBottom: spacing.md,
    },
    list: {
        flex: 1,
    },
    item: {
        paddingVertical: spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    itemText: {
        ...typography.body,
        color: colors.text,
    },
    itemSubtext: {
        ...typography.caption,
        marginTop: spacing.xs,
    },
    loading: {
        marginTop: spacing.md,
    },
    emptyText: {
        textAlign: 'center',
        color: colors.textLight,
        marginTop: spacing.md,
        ...typography.body,
    }
});
