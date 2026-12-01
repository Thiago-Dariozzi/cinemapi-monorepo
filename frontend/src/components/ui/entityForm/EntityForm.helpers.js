export const buildPayload = (fields, form) => {
    const payload = {};
    fields.forEach((field) => {
        if (field.omitIfEmpty && form[field.key] === "") {
            return;
        }
        payload[field.key] = field.coerce ? field.coerce(form[field.key]) : form[field.key];
    });
    return payload;
};

export const groupFields = (fields) => fields.reduce((rows, field) => {
    const lastRow = rows[rows.length - 1];
    if (field.group && lastRow?.group === field.group) {
        lastRow.fields.push(field);
        return rows;
    }
    rows.push({ key: field.key, group: field.group ?? null, fields: [field] });
    return rows;
}, []);

export const rowClassName = (row) => {
    if (row.fields[0].type === "checkbox") {
        return undefined;
    }
    return row.fields[0].size === "lg" ? "mb-4" : "mb-3";
};

export const firstInvalidField = (fields, errors) => fields.find((field) => errors[field.key] != null);
