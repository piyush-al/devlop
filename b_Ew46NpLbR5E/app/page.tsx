import { ExtensionShell } from "@/components/extension-shell"

export default function Page() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="rounded-2xl overflow-hidden shadow-2xl shadow-primary/10 border border-border">
        <ExtensionShell />
      </div>
    </main>
  )
}
