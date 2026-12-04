import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import FieldInput from "./FieldInput";

const titleField = { key: "title", label: "Título", type: "text", placeholder: "Nombre de la película" };

const genreField = {
    key: "genreId",
    label: "Género",
    type: "select",
    placeholder: "Seleccionar género...",
    optionsFrom: "genres"
};

const showingField = { key: "isShowing", label: "En cartelera", type: "checkbox" };

const genres = [
    { id: "g1", name: "Drama" },
    { id: "g2", name: "Terror" }
];

const ControlledField = ({ field, initialValue, onChange }) => {
    const [value, setValue] = useState(initialValue);

    const handleChange = (key, newValue) => {
        setValue(newValue);
        onChange(key, newValue);
    };

    return (
        <FieldInput
            field={field}
            value={value}
            onChange={handleChange}
            onBlur={vi.fn()}
            optionsSources={{ genres }} />
    );
};

describe("FieldInput", () => {
    it("asocia el label con el input", () => {
        render(<FieldInput field={titleField} value="" onChange={vi.fn()} onBlur={vi.fn()} />);

        expect(screen.getByLabelText("Título")).toHaveAttribute("placeholder", "Nombre de la película");
    });

    it("avisa el cambio con la key del campo y el valor escrito", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        render(<ControlledField field={titleField} initialValue="" onChange={onChange} />);

        await user.type(screen.getByLabelText("Título"), "Up");

        expect(onChange).toHaveBeenLastCalledWith("title", "Up");
    });

    it("avisa el blur con la key del campo", async () => {
        const user = userEvent.setup();
        const onBlur = vi.fn();
        render(<FieldInput field={titleField} value="" onChange={vi.fn()} onBlur={onBlur} />);

        await user.click(screen.getByLabelText("Título"));
        await user.tab();

        expect(onBlur).toHaveBeenCalledWith("title");
    });

    it("muestra el error y marca el campo como inválido si ya se tocó", () => {
        render(<FieldInput field={titleField} value="" touched error="El título es obligatorio" onChange={vi.fn()} onBlur={vi.fn()} />);

        expect(screen.getByLabelText("Título")).toHaveClass("is-invalid");
        expect(screen.getByText("El título es obligatorio")).toBeInTheDocument();
    });

    it("muestra el texto de ayuda y lo asocia al input", () => {
        const passwordField = { key: "password", label: "Contraseña", type: "password", helpText: "Con mayúscula y minúscula." };
        render(<ControlledField field={passwordField} initialValue="" onChange={vi.fn()} />);

        expect(screen.getByLabelText("Contraseña")).toHaveAccessibleDescription("Con mayúscula y minúscula.");
    });

    it("sin texto de ayuda no agrega una descripción", () => {
        render(<ControlledField field={titleField} initialValue="" onChange={vi.fn()} />);

        expect(screen.getByLabelText("Título")).not.toHaveAttribute("aria-describedby");
    });

    it("no muestra el error si el campo todavía no se tocó", () => {
        render(<FieldInput field={titleField} value="" error="El título es obligatorio" onChange={vi.fn()} onBlur={vi.fn()} />);

        expect(screen.getByLabelText("Título")).not.toHaveClass("is-invalid");
        expect(screen.queryByText("El título es obligatorio")).not.toBeInTheDocument();
    });

    it("arma el select con el placeholder y las opciones de optionsSources", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        render(<ControlledField field={genreField} initialValue="" onChange={onChange} />);

        expect(screen.getByRole("option", { name: "Seleccionar género..." })).toBeInTheDocument();

        await user.selectOptions(screen.getByLabelText("Género"), "Terror");

        expect(onChange).toHaveBeenCalledWith("genreId", "g2");
    });

    it("el checkbox avisa si quedó tildado", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        render(<ControlledField field={showingField} initialValue={false} onChange={onChange} />);

        await user.click(screen.getByLabelText("En cartelera"));

        expect(onChange).toHaveBeenCalledWith("isShowing", true);
        expect(screen.getByLabelText("En cartelera")).toBeChecked();
    });
});
