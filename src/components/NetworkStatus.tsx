"use client"
import { useEffect } from "react"
import { toast } from "sonner"
import { useOnlineStatus } from "@/hooks/useOnlineStatus"

export default function NetworkStatus() {
  const isOnline = useOnlineStatus()

  useEffect(() => {
    if (!isOnline) {
      toast("🔴 Hors ligne", {
        description: "Vous avez perdu la connexion Internet.",
        action: {
          label: "Réessayer",
          onClick: () => window.location.reload(),
        },
      })
      new Audio("/offline.mp3").play().catch(() => {})
    } else {
      toast("🟢 En ligne", {
        description: "Connexion rétablie.",
      })
      new Audio("/online.mp3").play().catch(() => {})
    }
  }, [isOnline])

  return null
}
