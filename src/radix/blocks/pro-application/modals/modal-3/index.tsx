"use client";

import { useState } from "react";
import { RiAppleFill, RiGoogleFill } from "react-icons/ri";

import { Button } from "@/radix/ui/button";
import { CardDescription, CardHeader, CardTitle } from "@/radix/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/radix/ui/dialog";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/radix/ui/field";
import { Input } from "@/radix/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/radix/ui/input-group";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export type LoginProvider = "apple" | "google";

/** Copy and wiring for the login form. */
export type LoginFormContent = {
  heading: string;
  description: string;
  usernameLabel: string;
  passwordLabel: string;
  submitLabel: string;
  dividerLabel: string;
  appleLabel: string;
  googleLabel: string;
  signUpPrompt: string;
  signUpLabel: string;
  signUpHref: string;
  termsHref: string;
  privacyHref: string;
  /** When set, the form submits in place instead of navigating. */
  onSubmit?: (values: { username: string; password: string }) => void;
  submitDisabled?: boolean;
  onProvider?: (provider: LoginProvider) => void;
  providersDisabled?: boolean;
};

const DEFAULT_LOGIN: LoginFormContent = {
  heading: "Welcome back",
  description: "Login with your Apple or Google account",
  usernameLabel: "Username",
  passwordLabel: "Password",
  submitLabel: "Login",
  dividerLabel: "Or continue with",
  appleLabel: "Login with Apple",
  googleLabel: "Login with Google",
  signUpPrompt: "Don't have an account?",
  signUpLabel: "Sign up",
  signUpHref: "#",
  termsHref: "#",
  privacyHref: "#",
};

function submitHandler(login: LoginFormContent) {
  const { onSubmit } = login;
  if (!onSubmit) return undefined;
  return (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const field = (name: string) => {
      const element = event.currentTarget.elements.namedItem(name);
      return element instanceof HTMLInputElement ? element.value : "";
    };
    onSubmit({ username: field("username"), password: field("password") });
  };
}

export type Modal3Props = Partial<LoginFormContent> & {
  /** "" renders no trigger: open the dialog through `open` instead. */
  triggerLabel?: string;
  /** Controlled open state; omit to let the trigger open it. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function Modal3({
  triggerLabel = "Open Modal",
  open,
  onOpenChange,
  ...overrides
}: Modal3Props) {
  const login = { ...DEFAULT_LOGIN, ...overrides };
  const [showPassword, setShowPassword] = useState(false);
  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  return (
    <div>
      <Dialog open={open} onOpenChange={onOpenChange}>
        {triggerLabel && (
          <DialogTrigger asChild>
            <Button>{triggerLabel}</Button>
          </DialogTrigger>
        )}

        <DialogContent className="gap-(--sc-space-4) rounded-xl p-(--sc-space-6) shadow-xl sm:max-w-100">
          {/* Modal Header */}
          <CardHeader className="text-center">
            <DialogTitle asChild>
              <CardTitle>{login.heading}</CardTitle>
            </DialogTitle>
            <DialogDescription asChild>
              <CardDescription>{login.description}</CardDescription>
            </DialogDescription>
          </CardHeader>

          {/* Modal Content */}

          <form onSubmit={submitHandler(login)}>
            <FieldGroup className="gap-(--sc-space-4)">
              {/* Form Fields */}
              <Field>
                <FieldLabel htmlFor="username">{login.usernameLabel}</FieldLabel>
                <Input id="username" type="text" />
              </Field>

              <Field>
                <FieldLabel htmlFor="password">{login.passwordLabel}</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    id="password"
                    type={showPassword ? "text" : "password"}
                  />
                  <InputGroupAddon align="inline-end">
                    <InputGroupButton size="icon-xs" onClick={togglePasswordVisibility}>
                      {showPassword ? (
                        <IconPlaceholder
                          lucide="EyeOffIcon"
                          tabler="IconEyeOff"
                          hugeicons="ViewOffSlashIcon"
                          phosphor="EyeSlashIcon"
                          remixicon="RiEyeOffLine"
                        />
                      ) : (
                        <IconPlaceholder
                          lucide="EyeIcon"
                          tabler="IconEye"
                          hugeicons="ViewIcon"
                          phosphor="EyeIcon"
                          remixicon="RiEyeLine"
                        />
                      )}
                    </InputGroupButton>
                  </InputGroupAddon>
                </InputGroup>
              </Field>

              {/* Divider */}
              <FieldSeparator className="my-0 *:data-[slot=field-separator-content]:bg-popover">
                {login.dividerLabel}
              </FieldSeparator>

              {/* Social Login Buttons */}
              <Field className="gap-(--sc-space-4)">
                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={() => login.onProvider?.("apple")}
                  disabled={login.providersDisabled}
                >
                  <RiAppleFill />
                  {login.appleLabel}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={() => login.onProvider?.("google")}
                  disabled={login.providersDisabled}
                >
                  <RiGoogleFill />
                  {login.googleLabel}
                </Button>
              </Field>

              {/* Login Button + Sign Up Link */}
              <Field className="gap-(--sc-space-4)">
                <Button type="submit" className="w-full" disabled={login.submitDisabled}>
                  {login.submitLabel}
                </Button>
                <FieldDescription className="text-center">
                  {login.signUpPrompt}{" "}
                  <a href={login.signUpHref} className="underline">
                    {login.signUpLabel}
                  </a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
