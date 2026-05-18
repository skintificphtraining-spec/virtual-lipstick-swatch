import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const shades = [
  {
    name: "001 Vega",
    color: "#d76f7d",
    finish: "Nebula Velvet Blurring Pot",
    tone: "Light cool pink",
    family: "Light / Cool",
    script: "This shade gives a soft fresh pink effect, perfect for customers who want a youthful and clean everyday look."
  },
  {
    name: "002 Aelia",
    color: "#c86b5d",
    finish: "Nebula Velvet Blurring Pot",
    tone: "Warm peach nude",
    family: "Light / Warm",
    script: "Aelia is a wearable peach nude shade that gives warmth to the face. Perfect for natural makeup and office looks."
  },
  {
    name: "003 Cupid",
    color: "#c6162f",
    finish: "Nebula Velvet Blurring Pot",
    tone: "Bright cool red",
    family: "Light / Cool",
    script: "Cupid is a statement red shade that instantly brightens the complexion. Best for customers who want a confident lip color."
  },
  {
    name: "004 Vulcan",
    color: "#9d3f4d",
    finish: "Nebula Velvet Blurring Pot",
    tone: "Cool rose mauve",
    family: "Cool",
    script: "Vulcan gives a soft mauve effect that looks elegant and polished. Great for customers who want a muted but classy shade."
  },
  {
    name: "005 Sol",
    color: "#b94a32",
    finish: "Nebula Velvet Blurring Pot",
    tone: "Deep warm terracotta",
    family: "Deep / Warm",
    script: "Sol is perfect for customers who love warm earthy shades. It gives a rich terracotta look that complements morena skin beautifully."
  },
  {
    name: "006 Halley",
    color: "#8f3538",
    finish: "Nebula Velvet Blurring Pot",
    tone: "Deep warm brick rose",
    family: "Deep / Warm",
    script: "Halley is a deeper warm shade that adds definition to the lips. Perfect for customers who want a stronger everyday color."
  },
  {
    name: "007 Rosastra",
    color: "#cf6f91",
    finish: "Nebula Velvet Blurring Pot",
    tone: "Light cool rosy pink",
    family: "Light / Cool",
    script: "Rosastra gives a romantic rosy pink finish. It is a good recommendation for customers who want a feminine and fresh look."
  },
  {
    name: "008 Jupiter",
    color: "#b91f2f",
    finish: "Nebula Velvet Blurring Pot",
    tone: "Deep warm red",
    family: "Deep / Warm",
    script: "Jupiter is a bold warm red that makes the look more powerful. Best for events, night makeup, or customers who love red shades."
  },
  {
    name: "009 Cosmic",
    color: "#c86d73",
    finish: "Nebula Velvet Blurring Pot",
    tone: "Light muted rose",
    family: "Light",
    script: "Cosmic is a soft muted rose shade that looks natural and easy to wear. Perfect for daily touch-ups and no-makeup makeup looks."
  },
  {
    name: "010 Apollo",
    color: "#d66d51",
    finish: "Nebula Velvet Blurring Pot",
    tone: "Warm coral peach",
    family: "Warm",
    script: "Apollo gives a warm coral peach effect that makes the face look bright and healthy. Great for customers who want a fresh summer shade."
  },
  {
    name: "011 Neptune",
    color: "#b76756",
    finish: "Nebula Velvet Blurring Pot",
    tone: "Warm nude brown",
    family: "Warm",
    script: "Neptune is a warm nude brown shade that is easy to pair with any makeup look. Perfect for customers who prefer natural but defined lips."
  },
  {
    name: "012 Mars",
    color: "#a95152",
    finish: "Nebula Velvet Blurring Pot",
    tone: "Cool dusty rose brown",
    family: "Cool",
    script: "Mars gives a dusty rose-brown finish that looks sophisticated and premium. Ideal for customers who want a mature elegant shade."
  },
  {
    name: "013 Eclipta",
    color: "#7a1f2f",
    finish: "Nebula Velvet Blurring Pot",
    tone: "Deep berry wine",
    family: "Deep",
    script: "Eclipta is a deep berry wine shade for a more dramatic look. Best for customers who want a bold and high-impact lip color."
  }
];

export default function VirtualLipstickSwatchApp() {
  const [selectedShade, setSelectedShade] = useState(shades[0]);
  const [intensity, setIntensity] = useState(80);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50 p-6 text-slate-900">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-rose-500">Virtual Beauty Experience</p>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Lipstick Virtual Swatch</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600">
            A simple concept app where customers can try lipstick shades virtually and BAs can use guided product spiels during selling.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Card className="overflow-hidden rounded-3xl border-0 shadow-xl">
            <CardContent className="p-6">
              <div className="relative mx-auto flex h-[520px] max-w-md items-center justify-center rounded-[2rem] bg-gradient-to-b from-rose-100 to-orange-50">
                <div className="relative h-[410px] w-[310px] rounded-[48%] bg-[#f3c2a8] shadow-2xl">
                  <div className="absolute left-1/2 top-20 h-16 w-32 -translate-x-1/2 rounded-full bg-[#e7aa91] opacity-40" />
                  <div className="absolute left-20 top-32 h-7 w-16 rounded-full bg-white shadow-inner">
                    <div className="absolute left-6 top-2 h-3 w-3 rounded-full bg-slate-800" />
                  </div>
                  <div className="absolute right-20 top-32 h-7 w-16 rounded-full bg-white shadow-inner">
                    <div className="absolute right-6 top-2 h-3 w-3 rounded-full bg-slate-800" />
                  </div>
                  <div className="absolute left-1/2 top-44 h-20 w-7 -translate-x-1/2 rounded-b-full bg-[#d99b83] opacity-70" />

                  <motion.div
                    key={selectedShade.name + intensity}
                    initial={{ scale: 0.92, opacity: 0.5 }}
                    animate={{ scale: 1, opacity: intensity / 100 }}
                    transition={{ duration: 0.25 }}
                    className="absolute left-1/2 top-[270px] h-14 w-32 -translate-x-1/2 rounded-[50%]"
                    style={{ backgroundColor: selectedShade.color }}
                  >
                    <div className="absolute left-1/2 top-1 h-5 w-28 -translate-x-1/2 rounded-t-full bg-white/20" />
                    <div className="absolute left-1/2 top-7 h-[2px] w-28 -translate-x-1/2 bg-black/20" />
                  </motion.div>
                </div>

                <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/80 p-4 shadow-lg backdrop-blur">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-slate-500">Selected Shade</p>
                      <h2 className="text-xl font-bold">{selectedShade.name}</h2>
                    </div>
                    <div className="h-12 w-12 rounded-full border-4 border-white shadow" style={{ backgroundColor: selectedShade.color }} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="rounded-3xl border-0 shadow-xl">
              <CardContent className="p-6">
                <h3 className="mb-4 text-2xl font-bold">Choose a shade</h3>
                <div className="grid grid-cols-2 gap-3">
                  {shades.map((shade) => (
                    <Button
                      key={shade.name}
                      variant={selectedShade.name === shade.name ? "default" : "outline"}
                      className="h-auto justify-start rounded-2xl p-3 text-left"
                      onClick={() => setSelectedShade(shade)}
                    >
                      <span className="mr-3 h-8 w-8 rounded-full border shadow-sm" style={{ backgroundColor: shade.color }} />
                      <span>
                        <span className="block font-semibold">{shade.name}</span>
                        <span className="block text-xs opacity-70">{shade.finish}</span>
                      </span>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-0 shadow-xl">
              <CardContent className="p-6">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-2xl font-bold">Intensity</h3>
                  <span className="rounded-full bg-rose-100 px-3 py-1 text-sm font-semibold text-rose-700">{intensity}%</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="100"
                  value={intensity}
                  onChange={(e) => setIntensity(Number(e.target.value))}
                  className="w-full accent-rose-500"
                />
                <p className="mt-3 text-sm text-slate-500">Use lower intensity for tint effect and higher intensity for full lipstick payoff.</p>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-0 shadow-xl">
              <CardContent className="p-6">
                <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-rose-500">BA Selling Guide</p>
                <h3 className="text-2xl font-bold">{selectedShade.name}</h3>
                <div className="mt-4 grid gap-3 text-sm">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="font-semibold text-slate-700">Tone</p>
                    <p className="text-slate-600">{selectedShade.tone}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="font-semibold text-slate-700">Finish</p>
                    <p className="text-slate-600">{selectedShade.finish}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="font-semibold text-slate-700">Shade Family</p>
                    <p className="text-slate-600">{selectedShade.family}</p>
                  </div>
                  <div className="rounded-2xl bg-rose-50 p-4">
                    <p className="font-semibold text-rose-700">Sample Spiel</p>
                    <p className="mt-1 text-slate-700">“{selectedShade.script}”</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
