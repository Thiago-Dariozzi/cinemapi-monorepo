import { toDateKey } from "../../../utils/dates";

const DEFAULT_PRESET_LABEL = "Este mes";

const addDays = (date, days) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

export const rangePresets = (today) => [
    { label: "Hoy", from: toDateKey(today), to: toDateKey(today) },
    { label: "Últimos 7 días", from: toDateKey(addDays(today, -6)), to: toDateKey(today) },
    { label: "Este mes", from: toDateKey(new Date(today.getFullYear(), today.getMonth(), 1)), to: toDateKey(today) },
    {
        label: "Mes anterior",
        from: toDateKey(new Date(today.getFullYear(), today.getMonth() - 1, 1)),
        to: toDateKey(new Date(today.getFullYear(), today.getMonth(), 0)),
    },
];

export const defaultRange = (presets) => {
    const { from, to } = presets.find((preset) => preset.label === DEFAULT_PRESET_LABEL);
    return { from, to };
};
