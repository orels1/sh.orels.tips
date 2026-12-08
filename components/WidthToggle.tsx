'use client';

import { Button } from "@/components/ui/button";
import { TextIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function WidthToggle() {
  const [hide, setHide] = useState(true);
  const [isNarrow, setIsNarrow] = useState(false);
  const pathname = usePathname();

  const handleToggleWidth = () => {
    setIsNarrow(!isNarrow);
    let container = document.querySelector("#main-container") as HTMLElement;
    if (!container) return;

    if (!isNarrow) {
      container.classList.remove("w-full");
      container.style.maxWidth = "65ch";
    } else {
      container.classList.add("w-full");
      container.style.maxWidth = "unset";
    }
  }

  useEffect(() => {
    setHide(pathname === "/");
  }, [pathname])

  if (hide) return null;

  return (
    <Button variant={isNarrow ? "outline" : "ghost"} onClick={handleToggleWidth}>
      <TextIcon />
    </Button>
  )
}
