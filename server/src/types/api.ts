// Para devolver errores de forma consistente.
// React podrá utilizar esta información para
// mostrar el mensaje correspondiente junto al campo del formulario.

export interface ApiErrorDetail {
  field: string;
  message: string;
}

export interface ApiError {
  message: string;
  errors?: ApiErrorDetail[];
}