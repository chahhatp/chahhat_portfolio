import { useId, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { content } from "@/content";
import { cn } from "@/lib/utils";
import { checkAddress, type Address, type Errors, type Field } from "./checkAddress";

const copy = content.shirty.store.address;

interface AddressStepProps {
  headingRef: React.Ref<HTMLHeadingElement>;
  onBack: () => void;
  onDone: (address: Address) => void;
}

const FIELDS: readonly { key: Field; label: string; autoComplete: string }[] = [
  { key: "name", label: copy.name, autoComplete: "name" },
  { key: "street", label: copy.street, autoComplete: "street-address" },
  { key: "pin", label: copy.pin, autoComplete: "postal-code" },
];

/** Guest checkout: no account; inline errors wired to each field with aria-describedby. */
export function AddressStep({ headingRef, onBack, onDone }: AddressStepProps) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Address>({ name: "", street: "", pin: "" });
  const [errors, setErrors] = useState<Errors>({});

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = checkAddress(values);
    setErrors(found);
    const first = FIELDS.find(({ key }) => found[key]);
    if (first) {
      formRef.current?.querySelector<HTMLInputElement>(`[name="${first.key}"]`)?.focus();
      return;
    }
    onDone({ ...values, pin: values.pin.replace(/\s+/g, "") });
  };

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={submit}
      className="mx-auto max-w-xl p-[21px] md:p-[34px]"
    >
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="font-heading text-[42px] leading-none font-black outline-none"
      >
        {copy.title}
      </h3>
      <p className="mt-[13px] text-sm font-semibold">{copy.guest}</p>
      {FIELDS.map(({ key, label, autoComplete }) => {
        const fieldId = `${id}-${key}`;
        const error = errors[key];
        const describedBy = [key === "pin" && `${fieldId}-hint`, error && `${fieldId}-error`]
          .filter(Boolean)
          .join(" ");
        return (
          <div key={key} className="mt-[21px]">
            <Label htmlFor={fieldId} className="font-semibold">
              {label}
            </Label>
            {key === "pin" && (
              <p id={`${fieldId}-hint`} className="mt-1 text-xs text-muted-foreground">
                {copy.pinHint}
              </p>
            )}
            <Input
              id={fieldId}
              name={key}
              autoComplete={autoComplete}
              inputMode={key === "pin" ? "numeric" : undefined}
              value={values[key]}
              onChange={(e) => setValues((prev) => ({ ...prev, [key]: e.target.value }))}
              aria-invalid={error ? true : undefined}
              aria-describedby={describedBy || undefined}
              className={cn(
                "mt-[8px] h-11 rounded-[13px] border-2 bg-card",
                error && "border-destructive",
              )}
            />
            {error && (
              <p
                id={`${fieldId}-error`}
                className="mt-[8px] text-sm font-semibold text-destructive"
              >
                {error}
              </p>
            )}
          </div>
        );
      })}
      <div className="mt-[34px] flex flex-wrap gap-[13px]">
        <Button
          type="button"
          variant="outline"
          className="min-h-11 rounded-full border-2 border-foreground font-semibold"
          onClick={onBack}
        >
          {copy.back}
        </Button>
        <Button type="submit" className="min-h-11 rounded-full font-semibold">
          {copy.submit}
        </Button>
      </div>
    </form>
  );
}
