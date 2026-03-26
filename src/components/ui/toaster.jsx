import { ToastDescription, ToastRoot, ToastTitle, Toaster } from "@chakra-ui/react";
import { toaster } from "./toasterInstance.js";

export function AppToaster() {
  return (
    <Toaster
      toaster={toaster}
      children={(toast) => (
        <ToastRoot>
          <ToastTitle>{toast.title}</ToastTitle>
          {toast.description ? <ToastDescription>{toast.description}</ToastDescription> : null}
        </ToastRoot>
      )}
    />
  );
}
