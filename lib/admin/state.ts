export interface AdminState {
  ok?: boolean;
  message: string;
  errors?: Record<string, string>;
  values?: Record<string, string | string[]>;
}

export const emptyAdminState: AdminState = { message: "" };
