import GradientBlur from "./GradientBlur";
import FloatingShapes from "./FloatingShapes";
import NoiseOverlay from "./NoiseOverlay";
import AnimatedGrid from "@/components/ui/AnimatedGrid/AnimatedGrid";

export default function Background() {
  return (
    <div className="absolute inset-0 overflow-hidden -z-10">

      <GradientBlur />

      <AnimatedGrid />

      <FloatingShapes />

      <NoiseOverlay />

    </div>
  );
}