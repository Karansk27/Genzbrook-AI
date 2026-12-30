export interface FormState {
  status: "idle" | "success" | "error" | "handoff";
  message: string;
  errors?: Record<string, string>;
  values?: Record<string, string>;
}

export const initialFormState: FormState = { status: "idle", message: "" };
