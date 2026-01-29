'use client'

import { SpiralAnimation } from "@/components/ui/spiral-animation"
import CloudWatchForm from "@/components/ui/cloud-watch-form";

export default function LoginPage() {
  return (
    <main>
        <div className="fixed inset-0 w-full h-full -z-10">
            <SpiralAnimation />
        </div>
        <CloudWatchForm />
    </main>
  )
}
