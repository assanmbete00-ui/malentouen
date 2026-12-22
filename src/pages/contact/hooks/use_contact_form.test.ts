import { act, renderHook } from "@testing-library/react";
import type { ChangeEvent, FormEvent } from "react";
import useContactForm from "./use_contact_form";
import type { ContactFormValues } from "../types";
import fr from "../../../../public/locales/fr/translate.json";
import en from "../../../../public/locales/en/translate.json";

describe("Contact form validation", () => {
  it.each([["fr", fr], ["en", en]] as const)(
    "preserves validation, edits and submission with %s messages",
    (_language, messages) => {
      const { result } = renderHook(() => useContactForm({
        requiredMessage: messages.CONTACT_FORM_REQUIRED,
        invalidEmailMessage: messages.CONTACT_FORM_INVALID_EMAIL,
      }));
      const change = (name: keyof ContactFormValues, value: string) => {
        const input = document.createElement("input");
        input.name = name;
        input.value = value;
        act(() => result.current.handleChange({ target: input } as ChangeEvent<HTMLInputElement>));
      };
      const submit = () => {
        const event = new Event("submit", { cancelable: true });
        act(() => result.current.handleSubmit(event as unknown as FormEvent<HTMLFormElement>));
        expect(event.defaultPrevented).toBe(true);
      };

      submit();
      expect(result.current.errors).toEqual({
        name: messages.CONTACT_FORM_REQUIRED,
        email: messages.CONTACT_FORM_REQUIRED,
        subject: messages.CONTACT_FORM_REQUIRED,
        message: messages.CONTACT_FORM_REQUIRED,
      });
      change("email", "invalid");
      expect(result.current.errors.email).toBeUndefined();
      submit();
      expect(result.current.errors.email).toBe(messages.CONTACT_FORM_INVALID_EMAIL);

      change("name", "Community visitor");
      change("email", "visitor@example.invalid");
      change("subject", "Information");
      change("message", "A request for information.");
      const values = result.current.values;
      submit();
      expect(result.current.errors).toEqual({});
      expect(result.current.values).toEqual(values);
      expect(result.current.values.phone).toBe("");
    },
  );
});
