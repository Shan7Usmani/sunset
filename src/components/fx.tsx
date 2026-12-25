"use client";
import BlurText from "@/components/reactbits/BlurText";
import ShinyText from "@/components/reactbits/ShinyText";
import CountUp from "@/components/reactbits/CountUp";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import FadeContent from "@/components/reactbits/FadeContent";
import ClickSpark from "@/components/reactbits/ClickSpark";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import StarBorder from "@/components/reactbits/StarBorder";

export { BlurText, ShinyText, CountUp, SpotlightCard, FadeContent, ClickSpark, AnimatedContent, StarBorder };

export function FxNumber({ value, className = "" }: { value: number; className?: string }) {
  return <CountUp to={value} duration={1.4} className={className} />;
}

export function FxHeading({ text, className = "" }: { text: string; className?: string }) {
  return <BlurText text={text} delay={70} animateBy="words" direction="top" className={className} />;
}

export function FxShine({ text, className = "" }: { text: string; className?: string }) {
  return <ShinyText text={text} speed={3} className={className} />;
}

export function FxCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <SpotlightCard className={className} spotlightColor="rgba(242, 164, 90, 0.18)">{children}</SpotlightCard>;
}

export function FxReveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return <AnimatedContent distance={40} direction="vertical" duration={0.7} delay={delay} threshold={0.1}>{<div className={className}>{children}</div>}</AnimatedContent>;
}

export function FxBorder({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <StarBorder as="div" color="#f2a45a" speed="5s" className={className}>{children}</StarBorder>;
}
