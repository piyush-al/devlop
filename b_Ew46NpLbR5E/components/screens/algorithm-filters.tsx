"use client"

import { useState } from "react"
import { ArrowLeft, Sparkles, Copy, Check, ChevronDown, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Slider } from "@/components/ui/slider"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import type { Screen } from "../extension-shell"

interface AlgorithmFiltersProps {
  navigateTo: (screen: Screen) => void
}

interface InfoTooltipProps {
  content: string
}

function InfoTooltip({ content }: InfoTooltipProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          className="w-4 h-4 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center hover:bg-accent/30 transition-colors ml-1.5"
          aria-label="More information"
        >
          <Info className="w-2.5 h-2.5 text-accent" />
        </button>
      </TooltipTrigger>
      <TooltipContent side="top" className="max-w-[200px] text-center bg-card border-border">
        {content}
      </TooltipContent>
    </Tooltip>
  )
}

export function AlgorithmFilters({ navigateTo }: AlgorithmFiltersProps) {
  const [baseInterests, setBaseInterests] = useState("")
  const [generatedPrompt, setGeneratedPrompt] = useState("")
  const [expandedInterests, setExpandedInterests] = useState("")
  const [disinterests, setDisinterests] = useState("")
  const [threshold, setThreshold] = useState([0.30])
  const [hardwareDevice, setHardwareDevice] = useState("auto")
  const [copied, setCopied] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [advancedOpen, setAdvancedOpen] = useState(false)

  const handleGeneratePrompt = async () => {
    if (!baseInterests.trim()) return
    setIsGenerating(true)
    // Simulate AI generation
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setGeneratedPrompt(
      `Focus on content related to: ${baseInterests}. Filter out distractions and non-educational videos. Prioritize tutorials, lectures, and in-depth explanations. Exclude entertainment, gaming (unless educational), and clickbait content.`
    )
    setIsGenerating(false)
  }

  const handleCopyPrompt = async () => {
    if (!generatedPrompt) return
    await navigator.clipboard.writeText(generatedPrompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSave = () => {
    // Save functionality - in real extension this would persist to storage
    alert("Settings saved! Please reload YouTube to apply changes.")
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="flex items-center gap-3 px-4 py-3 border-b border-white/10 bg-white/5 backdrop-blur-md">
        <button
          onClick={() => navigateTo("home")}
          className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors border border-white/10"
          aria-label="Go back"
        >
          <ArrowLeft className="w-4 h-4 text-foreground" />
        </button>
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <h1 className="font-bold text-foreground">Algorithm <span className="text-primary">Config</span></h1>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {/* Base Interests - Primary input at top */}
        <section className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg p-4 space-y-3">
          <div className="space-y-2">
            <div className="flex items-center">
              <Label htmlFor="base-interests" className="text-sm font-semibold text-foreground">
                Base Interests
              </Label>
              <InfoTooltip content="Enter your main topics of interest. The AI will use these to generate a comprehensive filtering prompt for YouTube content." />
            </div>
            <Textarea
              id="base-interests"
              placeholder="JEE, IIT, UPSC, Physics, Mathematics..."
              value={baseInterests}
              onChange={(e) => setBaseInterests(e.target.value)}
              className="min-h-[80px] bg-input border-border text-foreground placeholder:text-muted-foreground resize-none rounded-xl"
            />
          </div>
        </section>

        {/* Section C: Engine Tweaks */}
        <section className="space-y-4">
          <h2 className="text-sm font-medium text-muted-foreground">Engine Tweaks</h2>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Label htmlFor="threshold" className="text-sm text-foreground">
                  Filter Threshold
                </Label>
                <InfoTooltip content="Controls how strictly content is filtered. Lower values are more aggressive, higher values allow more content through." />
              </div>
              <span className="text-sm font-mono text-primary">
                {threshold[0].toFixed(2)}
              </span>
            </div>
            <Slider
              id="threshold"
              value={threshold}
              onValueChange={setThreshold}
              min={0}
              max={1}
              step={0.01}
              className="w-full"
            />
            <p className="text-xs text-muted-foreground">
              Lower = more strict filtering, Higher = more permissive
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center">
              <Label htmlFor="hardware-device" className="text-sm text-foreground">
                Hardware Device
              </Label>
              <InfoTooltip content="Select which hardware to use for AI processing. GPU is faster but requires compatible hardware. Auto will detect the best option." />
            </div>
            <Select value={hardwareDevice} onValueChange={setHardwareDevice}>
              <SelectTrigger id="hardware-device" className="bg-input border-border text-foreground">
                <SelectValue placeholder="Select device" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="auto">Auto</SelectItem>
                <SelectItem value="gpu">GPU</SelectItem>
                <SelectItem value="cpu">CPU</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </section>

        {/* Advanced Filtering - Collapsible */}
        <Collapsible open={advancedOpen} onOpenChange={setAdvancedOpen}>
          <CollapsibleTrigger asChild>
            <button className="flex items-center justify-between w-full p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 backdrop-blur-lg transition-all border border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-primary" />
                </div>
                <span className="text-sm font-semibold text-foreground">Advanced Filtering</span>
              </div>
              <ChevronDown 
                className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${
                  advancedOpen ? "rotate-180" : ""
                }`} 
              />
            </button>
          </CollapsibleTrigger>
          
          <CollapsibleContent className="space-y-5 pt-4">
            {/* Section A: Prompt Generator */}
            <section className="space-y-3">
              <h2 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                Prompt Generator
              </h2>

              <Button
                onClick={handleGeneratePrompt}
                disabled={!baseInterests.trim() || isGenerating}
                variant="secondary"
                className="w-full"
              >
                {isGenerating ? "Generating..." : "Generate Custom Prompt"}
              </Button>

              {generatedPrompt && (
                <div className="space-y-2">
                  <div className="flex items-center">
                    <Label className="text-sm text-foreground">Generated Prompt</Label>
                    <InfoTooltip content="AI-generated prompt based on your interests. You can copy this and use it directly or modify it as needed." />
                  </div>
                  <div className="relative">
                    <Textarea
                      readOnly
                      value={generatedPrompt}
                      className="min-h-[100px] bg-secondary/50 border-border text-foreground resize-none pr-12"
                    />
                    <button
                      onClick={handleCopyPrompt}
                      className="absolute top-2 right-2 p-2 rounded-md bg-secondary hover:bg-secondary/80 transition-colors"
                      aria-label="Copy to clipboard"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-success" />
                      ) : (
                        <Copy className="w-4 h-4 text-muted-foreground" />
                      )}
                    </button>
                  </div>
                </div>
              )}
            </section>

            {/* Section B: Filter Criteria */}
            <section className="space-y-3">
              <h2 className="text-sm font-medium text-muted-foreground">Filter Criteria</h2>
              
              <div className="space-y-2">
                <div className="flex items-center">
                  <Label htmlFor="expanded-interests" className="text-sm text-foreground">
                    Expanded Interests
                  </Label>
                  <InfoTooltip content="A detailed list of topics you want to see. Can be AI-generated or manually entered. More specific terms improve filtering accuracy." />
                </div>
                <Textarea
                  id="expanded-interests"
                  placeholder="Paste AI-generated or custom expanded interests..."
                  value={expandedInterests}
                  onChange={(e) => setExpandedInterests(e.target.value)}
                  className="min-h-[80px] bg-input border-border text-foreground placeholder:text-muted-foreground resize-none"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center">
                  <Label htmlFor="disinterests" className="text-sm text-foreground">
                    Disinterests
                  </Label>
                  <InfoTooltip content="Topics and content types you want to filter out. Videos matching these keywords will be hidden from your feed." />
                </div>
                <Textarea
                  id="disinterests"
                  placeholder="Gaming, vlogs, entertainment, shorts..."
                  value={disinterests}
                  onChange={(e) => setDisinterests(e.target.value)}
                  className="min-h-[80px] bg-input border-border text-foreground placeholder:text-muted-foreground resize-none"
                />
              </div>
            </section>
          </CollapsibleContent>
        </Collapsible>
      </div>

      {/* Footer - Save Button */}
      <footer className="p-4 border-t border-white/10 bg-white/5 backdrop-blur-md space-y-2">
        <Button
          onClick={handleSave}
          className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 text-primary-foreground font-semibold rounded-xl py-5"
        >
          Save Interests & Apply
        </Button>
        <p className="text-xs text-center text-muted-foreground">
          Reload YouTube after saving
        </p>
      </footer>
    </div>
  )
}
