'use client'

import { Component as EtheralShadow } from "@/components/ui/etheral-shadow";
import CloudWatchForm from "@/components/ui/cloud-watch-form";

export default function LoginPage() {
  return (
    <main>
        <div className="fixed inset-0 w-full h-full -z-10">
            <EtheralShadow
              color="rgba(128, 128, 128, 1)"
              animation={{ scale: 100, speed: 90 }}
              noise={{ opacity: 1, scale: 1.2 }}
              sizing="fill"
            />
        </div>
        <CloudWatchForm />
    </main>
  )
}
