import { Field, Label, Switch } from "@headlessui/react";

function Toggle({ label, enabled, onChange }) {
  return (
    <Field className="flex items-center justify-center gap-x-2">
      <Label>{label}</Label>
      <Switch
        checked={enabled}
        onChange={onChange}
        className="ltr group inline-flex h-6 w-11 items-center rounded-full bg-error data-checked:bg-success"
      >
        <span className="size-4 translate-x-1 rounded-full bg-secondary-0 group-data-checked:translate-x-6" />
      </Switch>
    </Field>
  );
}

export default Toggle;
