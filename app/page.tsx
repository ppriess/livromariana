import { BeachHeader } from "@/components/beach-header"
import { BeachHero } from "@/components/beach-hero"
import { BeachActivities } from "@/components/beach-activities"
import { BeachContent } from "@/components/beach-content"
import { BeachFooter } from "@/components/beach-footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <BeachHeader />
      <BeachHero />
      <BeachActivities />
      <BeachContent />
      <BeachFooter />
    </main>
  )
}
