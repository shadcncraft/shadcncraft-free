"use client";

import { cn } from "@/radix/lib/utils";
import {
  ProgressItem,
  ProgressItemContent,
  ProgressItemDescription,
  ProgressItemHeader,
  ProgressItemIndicator,
  ProgressItemSeparator,
  ProgressItemTitle,
} from "@/radix/components/pro-application/progress-item/progress-item-1";
import { Button } from "@/radix/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/radix/ui/card";
import { Field, FieldLabel, FieldSeparator } from "@/radix/ui/field";
import { Input } from "@/radix/ui/input";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export type LoginProvider = "apple" | "google" | "meta";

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
  metaLabel: string;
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
  metaLabel: "Login with Meta",
  signUpPrompt: "Don't have an account?",
  signUpLabel: "Sign up",
  signUpHref: "#",
  termsHref: "#",
  privacyHref: "#",
};

function submitHandler(content: LoginFormContent) {
  const { onSubmit } = content;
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

export type Multistep1Props = Partial<LoginFormContent> & {
  /** The sign-up steps beside the form; completed steps are filled. */
  steps?: ProgressItemType[];
  brandName?: string;
  brandHref?: string;
};

export default function Multistep1({
  steps = progressItems,
  brandName = "Acme Inc",
  brandHref = "#",
  ...overrides
}: Multistep1Props) {
  const login = { ...DEFAULT_LOGIN, ...overrides };
  return (
    <div className="container mx-auto grid min-h-svh items-center gap-(--sc-space-8) px-(--sc-space-8) py-(--sc-space-8) md:grid-cols-2 md:gap-(--sc-space-20) md:px-0">
      <div className="max-md:order-2">
        <div className="mx-auto flex w-full flex-col gap-(--sc-space-2_5) md:max-w-xs">
          <a
            href={brandHref}
            className="flex items-center gap-(--sc-space-2) self-center px-(--sc-space-1_5) py-(--sc-space-2) cn-sc-text-sm font-medium"
          >
            <div className="flex size-5 items-center justify-center rounded-md bg-primary cn-sc-text-sm font-semibold text-primary-foreground">
              <IconPlaceholder
                lucide="CommandIcon"
                tabler="IconCommand"
                hugeicons="CommandIcon"
                phosphor="CommandIcon"
                remixicon="RiCommandLine"
                className="size-3"
              />
            </div>
            {brandName}
          </a>

          <LoginForm3 login={login} />
        </div>
      </div>

      <Progress2 className="max-md:order-1" items={steps} />
    </div>
  );
}

function LoginForm3({
  className,
  login,
  ...props
}: React.ComponentProps<"div"> & { login: LoginFormContent }) {
  return (
    <div
      className={cn(
        "flex flex-col gap-(--sc-space-2_5) [&_a]:underline [&_a:hover]:text-primary",
        className
      )}
      {...props}
    >
      <Card>
        <CardHeader className="text-center">
          <CardTitle>{login.heading}</CardTitle>
          <CardDescription>{login.description}</CardDescription>
        </CardHeader>

        <CardContent>
          <form
            className="flex flex-col gap-(--sc-space-4)"
            onSubmit={submitHandler(login)}
          >
            <Button
              variant="outline"
              type="button"
              onClick={() => login.onProvider?.("apple")}
              disabled={login.providersDisabled}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M10.9094 3.95477C11.8635 3.95477 12.8746 4.4785 13.5939 5.38055C11.2357 6.68077 11.6173 10.0681 14.0002 10.9743C13.6726 11.7044 13.5149 12.0307 13.0929 12.6774C12.5043 13.5802 11.6742 14.704 10.6447 14.7126C9.73081 14.7225 9.49476 14.1143 8.25408 14.1218C7.01338 14.1284 6.75457 14.7246 5.83904 14.7155C4.81026 14.7063 4.02345 13.6916 3.43474 12.7888C1.78777 10.2661 1.61438 7.30441 2.63005 5.72919C3.35263 4.61081 4.49297 3.95673 5.56365 3.95673C6.65305 3.95686 7.33908 4.55829 8.24138 4.55829C9.11637 4.55808 9.64929 3.95483 10.9094 3.95477ZM10.634 0.666687C10.7596 1.51988 10.4124 2.35552 9.95427 2.94696C9.46414 3.58128 8.61949 4.07203 7.80095 4.04657C7.65163 3.22968 8.03367 2.38775 8.49919 1.82196C9.00988 1.19761 9.88523 0.718824 10.634 0.666687Z"
                  fill="currentColor"
                />
              </svg>
              {login.appleLabel}
            </Button>

            <Button
              variant="outline"
              type="button"
              onClick={() => login.onProvider?.("google")}
              disabled={login.providersDisabled}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M8.02294 4.81065C8.99798 4.81065 9.65569 5.23243 10.0307 5.58488L11.4961 4.15199C10.5961 3.31421 9.42491 2.79999 8.02294 2.79999C5.9921 2.79999 4.23819 3.9671 3.38431 5.66577L5.06322 6.97154C5.48439 5.71777 6.64981 4.81065 8.02294 4.81065ZM13.0077 8.11554C13.0077 7.68799 12.9731 7.37599 12.8981 7.05243H8.02294V8.98221H10.8846C10.8269 9.46177 10.5153 10.184 9.82301 10.6693L11.4615 11.9404C12.4423 11.0333 13.0077 9.69865 13.0077 8.11554ZM5.06899 9.02843C4.95937 8.70488 4.8959 8.35821 4.8959 7.99999C4.8959 7.64177 4.95937 7.2951 5.06322 6.97154L3.38431 5.66577C3.03237 6.37065 2.83044 7.16221 2.83044 7.99999C2.83044 8.83777 3.03237 9.62932 3.38431 10.3342L5.06899 9.02843ZM8.02294 13.2C9.42491 13.2 10.6019 12.7378 11.4615 11.9404L9.82301 10.6693C9.38453 10.9755 8.79605 11.1893 8.02294 11.1893C6.64981 11.1893 5.48439 10.2822 5.06899 9.02843L3.39008 10.3342C4.24396 12.0329 5.9921 13.2 8.02294 13.2Z"
                  fill="currentColor"
                />
              </svg>
              {login.googleLabel}
            </Button>

            <FieldSeparator className="my-0 *:data-[slot=field-separator-content]:bg-card">
              {login.dividerLabel}
            </FieldSeparator>

            <Field>
              <FieldLabel htmlFor="username">{login.usernameLabel}</FieldLabel>
              <Input id="username" required />
            </Field>

            <Field>
              <FieldLabel htmlFor="password">{login.passwordLabel}</FieldLabel>
              <Input id="password" type="password" required />
            </Field>

            <Button type="submit" disabled={login.submitDisabled}>
              {login.submitLabel}
            </Button>

            <p className="text-center cn-sc-text-sm text-foreground">
              {login.signUpPrompt} <a href={login.signUpHref}>{login.signUpLabel}</a>
            </p>
          </form>
        </CardContent>
      </Card>

      <p className="text-center cn-sc-text-xs text-balance text-muted-foreground">
        By clicking continue, you agree to our{" "}
        <a href={login.termsHref}>Terms of Service</a> and{" "}
        <a href={login.privacyHref}>Privacy Policy</a>.
      </p>
    </div>
  );
}

export type ProgressItemType = {
  title: string;
  description: string;
  completed?: boolean;
};

const progressItems: ProgressItemType[] = [
  {
    title: "Account Setup",
    description: "Create your profile and set up basic information to get started.",
    completed: true,
  },
  {
    title: "Verify Identity",
    description: "Upload a valid ID and complete verification.",
    completed: true,
  },
  {
    title: "Choose Plan",
    description: "Select the subscription plan that best fits your needs and budget.",
    completed: true,
  },
  {
    title: "Start Using",
    description: "Begin exploring features and customize your experience.",
    completed: false,
  },
];

function Progress2({
  items,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  items: ProgressItemType[];
}) {
  return (
    <div className={cn("flex flex-col", className)} {...props}>
      {items.map((item, index) => (
        <ProgressItem key={index} direction="vertical">
          <ProgressItemHeader>
            <ProgressItemIndicator variant={item.completed ? "default" : "outline"}>
              {index + 1}
            </ProgressItemIndicator>
            <ProgressItemSeparator />
          </ProgressItemHeader>

          <ProgressItemContent>
            <ProgressItemTitle>{item.title}</ProgressItemTitle>
            <ProgressItemDescription>{item.description}</ProgressItemDescription>
          </ProgressItemContent>
        </ProgressItem>
      ))}
    </div>
  );
}
