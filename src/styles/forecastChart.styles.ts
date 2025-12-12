import { StyleSheet } from "react-native";
import { colors, spacing, typography } from "./colors";

export const ForecastChartStyles = StyleSheet.create({
    container: {
        width: "100%",
        paddingVertical: spacing.lg,
        backgroundColor: colors.background,
    },

    canvas: {
        height: 300,
        width: "100%",
        backgroundColor: colors.cardBackground,
    },

    chartLayer: {
        position: "absolute",
        top: 0,
    },

    overlayContainer: {
        position: "absolute",
        top: 0,
        left: 0,
        zIndex: 100,
        elevation: 100,
    },

    itemContainer: {
        position: "absolute",
        width: 40,
        alignItems: "center",
    },

    /* =============================
       TOP: DIA / DATA / ÍCONE
    ============================== */

    dateText: {
        ...typography.small,
        fontWeight: "600",
        color: colors.textLight,
        textAlign: "center",
        marginBottom: spacing.xs / 2, // 2px
    },

    labelText: {
        ...typography.small,
        fontWeight: "600",
        color: colors.text,
        textAlign: "center",
        marginBottom: spacing.xs, // 4px
    },

    iconImage: {
        width: 36,
        height: 36,
        resizeMode: "contain",
        marginTop: spacing.xs,
        marginBottom: spacing.xs,
    },

    /* =============================
       BOTTOM: ÍCONE DE CHUVA E %
    ============================== */

    rainContainer: {
        position: "absolute",
        left: 0,
        right: 0,
        alignItems: "center",
        justifyContent: "center",
    },

    rainText: {
        ...typography.small,
        fontWeight: "600",
        color: colors.primary,
        textAlign: "center",
        marginTop: spacing.xs / 2,
    },

    /* =============================
       TEMPERATURAS (ACIMA / ABAIXO)
    ============================== */

    maxTempText: {
        ...typography.caption,
        fontWeight: "700",
        color: colors.text,
        textAlign: "center",
        marginTop: 10,
    },

    minTempText: {
        ...typography.caption,
        fontWeight: "700",
        color: colors.text,
        textAlign: "center",
        position: 'absolute',
    },
});
