"use client";

import type { ReactNode } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";

interface SlideOverProps {
  title: string;
  description?: string;
  trigger: ReactNode;
  children: ReactNode;
}

export function SlideOver({ title, description, trigger, children }: SlideOverProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="left-auto right-0 top-0 h-screen max-h-screen w-full max-w-xl translate-x-0 translate-y-0 rounded-none rounded-l-[2rem] border-l">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description ? <DialogDescription>{description}</DialogDescription> : null}
        </DialogHeader>
        <div className="mt-2 overflow-y-auto pr-2">{children}</div>
      </DialogContent>
    </Dialog>
  );
}

