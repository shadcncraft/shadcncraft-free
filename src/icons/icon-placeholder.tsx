"use client";

import { Suspense } from "react";
import { SquareIcon } from "lucide-react";
import type { IconLibraryName } from "shadcn/icons";

import { useIconLibrary } from "@/icons/icon-library-context";
import { IconHugeicons } from "./icon-hugeicons";
import { IconLucide } from "./icon-lucide";
import { IconPhosphor } from "./icon-phosphor";
import { IconRemixicon } from "./icon-remixicon";
import { IconTabler } from "./icon-tabler";

/** Installable / blocks: eager loaders, `iconLibrary` defaults to lucide. */
export type IconPlaceholderProps = React.ComponentProps<"svg"> &
  Partial<Record<IconLibraryName, string>> & {
    iconLibrary?: IconLibraryName;
  };

function restSvgProps(props: IconPlaceholderProps): React.ComponentProps<"svg"> {
  const {
    lucide: _l,
    tabler: _t,
    hugeicons: _h,
    phosphor: _p,
    remixicon: _r,
    iconLibrary: _i,
    ...rest
  } = props;
  return rest;
}

/** Icon loaders expect numeric `strokeWidth`; SVG attrs allow string. */
function propsForIconLoader(rest: React.ComponentProps<"svg">) {
  const { strokeWidth: swRaw, ...svgRest } = rest;
  if (swRaw === undefined) return svgRest;
  const strokeWidth =
    typeof swRaw === "number" ? swRaw : Number.parseFloat(String(swRaw));
  if (Number.isNaN(strokeWidth)) return svgRest;
  return { ...svgRest, strokeWidth };
}

export function IconPlaceholder({ ...props }: IconPlaceholderProps) {
  // Get the icon library from somewhere
  const iconLibrary = useIconLibrary();

  const iconName = props[iconLibrary];
  const rest = restSvgProps({ iconLibrary, ...props });
  const loaderProps = propsForIconLoader(rest);

  if (!iconName) {
    return null;
  }

  return (
    <Suspense fallback={<SquareIcon {...rest} />}>
      {iconLibrary === "lucide" && <IconLucide name={iconName} {...loaderProps} />}
      {iconLibrary === "tabler" && <IconTabler name={iconName} {...loaderProps} />}
      {iconLibrary === "hugeicons" && <IconHugeicons name={iconName} {...loaderProps} />}
      {iconLibrary === "phosphor" && <IconPhosphor name={iconName} {...loaderProps} />}
      {iconLibrary === "remixicon" && <IconRemixicon name={iconName} {...loaderProps} />}
    </Suspense>
  );
}
