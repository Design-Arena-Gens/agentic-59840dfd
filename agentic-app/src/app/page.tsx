import { Fragment } from "react";
import styles from "./page.module.css";

type SlideVariant = "market" | "structure";

type SlideMetric = {
  label: string;
  value: string;
  caption?: string;
};

type SlideData = {
  id: string;
  variant: SlideVariant;
  eyebrow: string;
  title: string;
  subtitle?: string;
  metrics?: SlideMetric[];
  bullets: string[];
  insightLabel: string;
  insightText: string;
  insightSequence?: string[];
};

const slides: SlideData[] = [
  {
    id: "slide-2",
    variant: "market",
    eyebrow: "Slide 2 — India’s Burger Market",
    title: "India QSR & Burger Opportunity",
    subtitle:
      "All market signals in one view for investors assessing the burger category inflection point.",
    metrics: [
      {
        label: "Market Expansion",
        value: "₹82,000 Cr → ₹1,50,000 Cr",
        caption: "India QSR Market projected by 2030",
      },
      {
        label: "Burger Category CAGR",
        value: "~20%",
        caption: "Fastest-growing format in the national QSR mix",
      },
      {
        label: "Regional Momentum",
        value: "50+ Brands",
        caption: "Regional & city-level burger operators",
      },
    ],
    bullets: [
      "India QSR Market: ₹82,000 Cr → ₹1,50,000 Cr by 2030",
      "Burger category growing at ~20% CAGR",
      "Global chains dominate the category",
      "No Indian national burger champion exists",
      "50+ regional & city-level burger brands",
    ],
    insightLabel: "Single Key Insight",
    insightText:
      "India’s fastest-growing QSR category has no homegrown national leader yet.",
  },
  {
    id: "slide-3",
    variant: "structure",
    eyebrow: "Slide 3 — Market Structure",
    title: "Perfect Roll-Up Opportunity",
    subtitle:
      "Fragmentation across brands, supply, and pricing unlocks value for a national platform strategy.",
    metrics: [
      {
        label: "Step 1",
        value: "Fragmentation",
        caption: "Dozens of independent operators split category share",
      },
      {
        label: "Step 2",
        value: "Consolidation",
        caption: "Acquire and systematise regional winners",
      },
      {
        label: "Step 3",
        value: "Multiple Expansion",
        caption: "Drive scale efficiencies and re-rate valuations",
      },
      {
        label: "Step 4",
        value: "Market Leadership",
        caption: "Establish the first homegrown national burger champion",
      },
    ],
    bullets: [
      "Highly fragmented burger brand landscape",
      "No dominant Indian platform",
      "Inefficient supply chains",
      "Scattered branding and pricing",
    ],
    insightLabel: "Investor Insight",
    insightText:
      "Fragmentation → Consolidation → Multiple Expansion → Market Leadership",
    insightSequence: [
      "Fragmentation",
      "Consolidation",
      "Multiple Expansion",
      "Market Leadership",
    ],
  },
];

export default function Home() {
  return (
    <main className={styles.slides}>
      {slides.map((slide) => {
        const sequence = slide.insightSequence ?? [];

        return (
          <section
            key={slide.id}
            className={`${styles.slide} ${styles[slide.variant]}`}
            aria-labelledby={`${slide.id}-title`}
          >
            <div className={styles.slideInner}>
              <header className={styles.header}>
                <span className={styles.eyebrow}>{slide.eyebrow}</span>
                <h1 id={`${slide.id}-title`} className={styles.title}>
                  {slide.title}
                </h1>
                {slide.subtitle ? (
                  <p className={styles.subtitle}>{slide.subtitle}</p>
                ) : null}
              </header>

              {slide.metrics && slide.metrics.length > 0 ? (
                <div className={styles.metricGrid}>
                  {slide.metrics.map((metric) => (
                    <div key={metric.label} className={styles.metricCard}>
                      <span className={styles.metricLabel}>{metric.label}</span>
                      <span className={styles.metricValue}>{metric.value}</span>
                      {metric.caption ? (
                        <p className={styles.metricCaption}>{metric.caption}</p>
                      ) : null}
                    </div>
                  ))}
                </div>
              ) : null}

              <div className={styles.body}>
                <ul className={styles.bullets}>
                  {slide.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>

              <div className={styles.insight}>
                <span className={styles.insightLabel}>{slide.insightLabel}</span>
                {sequence.length > 0 ? (
                  <>
                    <div className={styles.insightSequence}>
                      {sequence.map((stage, index) => (
                        <Fragment key={`${slide.id}-${stage}-${index}`}>
                          <span className={styles.sequenceItem}>{stage}</span>
                          {index < sequence.length - 1 ? (
                            <span
                              className={styles.sequenceArrow}
                              aria-hidden="true"
                            />
                          ) : null}
                        </Fragment>
                      ))}
                    </div>
                    <p className={styles.insightText}>{slide.insightText}</p>
                  </>
                ) : (
                  <p className={styles.insightText}>{slide.insightText}</p>
                )}
              </div>
            </div>
          </section>
        );
      })}
    </main>
  );
}
