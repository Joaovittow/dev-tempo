import { getWeatherIcon } from "@/services/weatherService";
import { colors } from "@/styles/colors";
import { ForecastChartStyles } from "@/styles/forecastChart.styles";
import { ForecastItem } from "@/types/weather";
import * as shape from "d3-shape";
import React, { useMemo, useState } from "react";
import { Dimensions, Image, ScrollView, Text, View } from "react-native";
import { Circle, G, Line, Svg } from "react-native-svg";
import { LineChart } from "react-native-svg-charts";

interface ForecastChartProps {
    data: ForecastItem[];
    mode: "hourly" | "daily";
}

interface ChartPoint {
    valMax: number;
    valMin: number;
    icon: string;
    dayLabel: string;
    dateLabel: string;
    pop: number;
    dt: number;
}

interface ChartCallbackProps {
    x: (index: number) => number;
    y: (value: number) => number;
    data?: number[]; // Injected by LineChart
}

const { width } = Dimensions.get("window");

export default function ForecastChart({ data, mode }: ForecastChartProps) {
    const [containerWidth, setContainerWidth] = useState(0);
    const [xPositions, setXPositions] = useState<number[]>([]);

    const chartHeight = 300;
    const insetTop = 100;
    const insetBottom = 80;
    const horizontalInset = 20;
    const ITEM_WIDTH = 70; // Width per item to ensure good spacing

    const processedData = useMemo<ChartPoint[]>(() => {
        if (mode === "hourly") {
            return data.slice(0, 8).map((item) => {
                const d = new Date(item.dt * 1000);
                return {
                    valMax: Math.round(item.main.temp),
                    valMin: Math.round(item.main.temp),
                    icon: item.weather[0]?.icon,
                    dayLabel: d.getHours().toString().padStart(2, "0") + ":00",
                    dateLabel: "",
                    pop: Math.round(item.pop * 100),
                    dt: item.dt,
                };
            });
        }

        const map = new Map<string, any>();
        const today = new Date().toLocaleDateString("pt-BR");

        data.forEach((item) => {
            const d = new Date(item.dt * 1000);
            const key = d.toLocaleDateString("pt-BR");
            let weekday = d
                .toLocaleDateString("pt-BR", { weekday: "short" })
                .replace(".", "")
                .toUpperCase();

            if (key === today) weekday = "HOJE";

            const day = d.getDate().toString();

            if (!map.has(key)) {
                map.set(key, {
                    max: item.main.temp_max,
                    min: item.main.temp_min,
                    icons: [item.weather[0]?.icon],
                    pops: [item.pop],
                    dayLabel: weekday,
                    dateLabel: day,
                });
            } else {
                const m = map.get(key);
                m.max = Math.max(m.max, item.main.temp_max);
                m.min = Math.min(m.min, item.main.temp_min);
                m.icons.push(item.weather[0]?.icon);
                m.pops.push(item.pop);
            }
        });

        return Array.from(map.values()).map((v) => ({
            valMax: Math.round(v.max),
            valMin: Math.round(v.min),
            icon: v.icons[Math.floor(v.icons.length / 2)],
            dayLabel: v.dayLabel,
            dateLabel: v.dateLabel,
            pop: Math.round(
                (v.pops.reduce((a: number, b: number) => a + b, 0) / v.pops.length) *
                100
            ),
            dt: 0,
        }));
    }, [data, mode]);

    if (processedData.length === 0) return null;

    const maxData = processedData.map((p) => p.valMax);
    const minData = processedData.map((p) => p.valMin);

    const rawMax = Math.max(...maxData, ...minData);
    const rawMin = Math.min(...maxData, ...minData);
    const padding = (rawMax - rawMin || 10) * 0.8;

    const yMax = rawMax + padding;
    const yMin = rawMin - padding;

    // Calculate content width based on items
    // Using Math.max to ensure it fills at least the screen
    const contentWidth = useMemo(() => {
        const calculated = processedData.length * ITEM_WIDTH;
        return Math.max(containerWidth, calculated);
    }, [containerWidth, processedData.length]);

    // Calculate X positions manually with insets
    React.useEffect(() => {
        if (contentWidth > 0 && processedData.length > 0) {
            const count = processedData.length;
            const availableWidth = contentWidth - (horizontalInset * 2);
            const step = count > 1 ? availableWidth / (count - 1) : 0;

            const positions = processedData.map((_, i) =>
                count > 1 ? horizontalInset + (i * step) : contentWidth / 2
            );
            setXPositions(positions);
        }
    }, [contentWidth, processedData]);

    const ChartPoints = ({ x, y, data }: Partial<ChartCallbackProps>) => {
        if (!x || !y || !data) return null;
        return (
            <G>
                {data.map((value, index) => (
                    <Circle
                        key={index}
                        cx={x(index)}
                        cy={y(value)}
                        r={3}
                        fill={colors.primary}
                        stroke={colors.cardBackground}
                        strokeWidth={2}
                    />
                ))}
            </G>
        );
    };

    const chartColor = "#FFC107"; // More yellow than default warning

    return (
        <View style={ForecastChartStyles.container}>
            <View
                style={ForecastChartStyles.canvas}
                onLayout={(event) => {
                    const w = event.nativeEvent.layout.width;
                    if (w > 0 && w !== containerWidth) {
                        setContainerWidth(w);
                    }
                }}
            >
                {containerWidth > 0 && (
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ width: contentWidth, height: chartHeight }}
                    >
                        {processedData.length > 0 && (
                            <>
                                {/* 0. Background Grid: Vertical Dashed Lines (Behind everything) */}
                                {xPositions.length > 0 && (
                                    <View
                                        style={{
                                            position: "absolute",
                                            top: 0,
                                            left: 0,
                                            width: contentWidth,
                                            height: chartHeight,
                                            zIndex: 0,
                                        }}
                                        pointerEvents="none"
                                    >
                                        <Svg height={chartHeight} width={contentWidth}>
                                            {xPositions.map((tx, i) => (
                                                <Line
                                                    key={`grid-${i}`}
                                                    x1={tx}
                                                    y1={insetTop}
                                                    x2={tx}
                                                    y2={chartHeight - insetBottom}
                                                    stroke={colors.border}
                                                    strokeWidth={1}
                                                    strokeDasharray={[4, 4]}
                                                />
                                            ))}
                                        </Svg>
                                    </View>
                                )}

                                {/* 1. Visual Chart: Max Temp Line + Dots */}
                                <LineChart
                                    style={[
                                        ForecastChartStyles.chartLayer,
                                        { height: chartHeight, width: contentWidth, zIndex: 1 }
                                    ]}
                                    data={maxData}
                                    svg={{ stroke: chartColor, strokeWidth: 2 }}
                                    yMin={yMin}
                                    yMax={yMax}
                                    contentInset={{
                                        top: insetTop,
                                        bottom: insetBottom,
                                        left: horizontalInset,
                                        right: horizontalInset
                                    }}
                                    curve={shape.curveCatmullRom}
                                >
                                    <ChartPoints />
                                </LineChart>

                                {/* 2. Visual Chart: Min Temp Line + Dots */}
                                <LineChart
                                    style={[
                                        ForecastChartStyles.chartLayer,
                                        { height: chartHeight, width: contentWidth, zIndex: 2 }
                                    ]}
                                    data={minData}
                                    svg={{
                                        stroke: chartColor,
                                        strokeWidth: 2,
                                        opacity: 0.7,
                                    }}
                                    yMin={yMin}
                                    yMax={yMax}
                                    contentInset={{
                                        top: insetTop,
                                        bottom: insetBottom,
                                        left: horizontalInset,
                                        right: horizontalInset
                                    }}
                                    curve={shape.curveCatmullRom}
                                >
                                    <ChartPoints />
                                </LineChart>

                                {/* 3. Overlay: Labels, Icons, Text */}
                                {xPositions.length > 0 && (
                                    <View
                                        style={[
                                            ForecastChartStyles.overlayContainer,
                                            { width: contentWidth, height: chartHeight }
                                        ]}
                                        pointerEvents="none"
                                    >
                                        {processedData.map((item, i) => {
                                            if (xPositions[i] === undefined) return null;

                                            // Center overlap around the x position
                                            let leftPos = xPositions[i] - 20;

                                            return (
                                                <View
                                                    key={i}
                                                    style={[
                                                        ForecastChartStyles.itemContainer,
                                                        { left: leftPos }
                                                    ]}
                                                >
                                                    {/* Top Labels */}
                                                    <Text style={ForecastChartStyles.dateText}>
                                                        {item.dateLabel}
                                                    </Text>
                                                    <Text style={ForecastChartStyles.labelText}>
                                                        {item.dayLabel}
                                                    </Text>
                                                    <Image
                                                        source={{ uri: getWeatherIcon(item.icon) }}
                                                        style={ForecastChartStyles.iconImage}
                                                    />

                                                    {/* Max Temp */}
                                                    <Text style={ForecastChartStyles.maxTempText}>
                                                        {item.valMax}°
                                                    </Text>

                                                    {/* Min Temp (Daily only) */}
                                                    {mode === "daily" && (
                                                        <Text
                                                            style={[
                                                                ForecastChartStyles.minTempText,
                                                                { top: chartHeight - insetBottom + 10 }
                                                            ]}
                                                        >
                                                            {item.valMin}°
                                                        </Text>
                                                    )}

                                                    {/* Rain/Pop */}
                                                    <View
                                                        style={[
                                                            ForecastChartStyles.rainContainer,
                                                            { top: chartHeight - insetBottom + 40 }
                                                        ]}
                                                    >
                                                        <Image
                                                            source={{
                                                                uri: "https://cdn-icons-png.flaticon.com/512/414/414974.png",
                                                            }}
                                                            style={{
                                                                width: 12,
                                                                height: 12,
                                                                tintColor: colors.primary,
                                                            }}
                                                        />
                                                        <Text style={ForecastChartStyles.rainText}>
                                                            {item.pop}%
                                                        </Text>
                                                    </View>
                                                </View>
                                            );
                                        })}
                                    </View>
                                )}
                            </>
                        )}
                    </ScrollView>
                )}
            </View>
        </View>
    );
}
