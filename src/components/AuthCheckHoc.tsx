import React, { ComponentType } from "react";
import { getAuthToken } from "../utils/auth";

function withAuthCheck<P>(WrappedComponent: ComponentType<P>, shouldAuth: boolean) {
  function AuthCheckedComponent(props: P) {
    if (typeof window === "undefined") return null; // SSR safe

    const token = typeof window !== "undefined" ? getAuthToken() : null;

    if (token && !shouldAuth) return null;

    // @ts-ignore
    return <WrappedComponent {...props} />;
  }
  return AuthCheckedComponent;
}

export default withAuthCheck;