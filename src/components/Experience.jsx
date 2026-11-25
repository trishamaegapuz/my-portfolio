
import { useEffect, useRef, useState } from "react";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCalendar,
  FiChevronLeft,
  FiChevronRight,
  FiMaximize2,
  FiX,
} from "react-icons/fi";

const experiences = [
  {
    id: 1,
    title: "Team Budget Monitoring — 2nd Place Award",
    category: "ACHIEVEMENT",
    date: "Team Budget Monitoring presentation",
    image: "/team-budget-award.jpg",
    description:
      "Our team received 2nd Place recognition for the Team Budget Monitoring project. This achievement highlights our teamwork, preparation, and project presentation.",
  },
  {
    id: 2,
    title: "Team Budget Monitoring Awarding",
    category: "TEAM ACHIEVEMENT",
    date: "Awarding ceremony",
    image: "/team-budget-awarding.jpg",
    description:
      "A team photo from the awarding ceremony, including the 2nd Place recognition and ₱3,000 prize.",
  },
  {
    id: 3,
    title: "Team Budget Monitoring Presentation",
    category: "PROJECT PRESENTATION",
    date: "Academic project presentation",
    image: "/team-budget-presentation.jpg",
    description:
      "Presenting our Team Budget Monitoring project to evaluators. The experience helped us practice explaining our system, its purpose, and its value.",
  },
  {
    id: 4,
    title: "Team Presentation and Evaluation",
    category: "PRESENTATION EXPERIENCE",
    date: "Project evaluation",
    image: "/team-budget-evaluation.jpg",
    description:
      "A moment from the presentation and evaluation session with our team and panel.",
  },
  {
    id: 5,
    title: "ICT Students Organization Activity",
    category: "ACADEMIC COMMUNITY",
    date: "ICT students activity",
    image: "/ict-organization-team.jpg",
    description:
      "A group photo with members of the Information and Communication Technology Students Organization.",
  },
  {
    id: 6,
    title: "Presenting as a Team",
    category: "TEAMWORK",
    date: "Presentation session",
    image: "/team-budget-panel.jpg",
    description:
      "Working together during the presentation session, coordinating with teammates and responding to the panel.",
  },
  {
    id: 7,
    title: "Live System Demonstration",
    category: "SYSTEM DEMO",
    date: "Project demonstration",
    image: "/team-budget-demo.jpg",
    description:
      "Demonstrating the project using a laptop during the evaluation. This reflects our practical work and teamwork beyond preparing slides.",
  },
];

const capstoneExperiences = [
  {
    id: 8,
    title: "Capstone Defense Team Photo",
    category: "CAPSTONE DEFENSE",
    date: "Capstone project defense",
    image: "/capstone-defended-1.jpg",
    description:
      "A team photo after presenting our capstone project, marking an important milestone in our academic journey.",
  },
  {
    id: 9,
    title: "Capstone Project Defended",
    category: "DEFENSE MILESTONE",
    date: "Capstone project defense",
    image: "/capstone-defended-2.jpg",
    description:
      "Celebrating the successful defense of our capstone project with our team and faculty members.",
  },
  {
    id: 10,
    title: "Celebrating Our Capstone Defense",
    category: "TEAM ACHIEVEMENT",
    date: "Capstone project defense",
    image: "/capstone-defended-3.jpg",
    description:
      "Another memorable team photo after completing our capstone project presentation and defense.",
  },
  {
    id: 11,
    title: "Live System Demonstration",
    category: "SYSTEM DEMONSTRATION",
    date: "Capstone project defense",
    image: "/capstone-defended-4.jpg",
    description:
      "Demonstrating our developed system to the evaluators as part of the capstone defense.",
  },
  {
    id: 12,
    title: "Presenting Our Capstone Project",
    category: "PROJECT PRESENTATION",
    date: "Capstone project defense",
    image: "/capstone-defended-5.jpg",
    description:
      "Presenting our project and responding to questions during the capstone evaluation.",
  },
];

const proposalCapstoneOneExperiences = [
  {
    id: 13,
    title: "Budget Proposal Presentation",
    category: "PROPOSAL PRESENTATION",
    date: "Project proposal presentation",
    image: "/proposal-capstone1-1.jpg",
    description:
      "Presenting our proposed project and explaining its goals, scope, and planned solution as part of our academic project journey.",
  },
  {
    id: 14,
    title: "Capstone 1 Presentation",
    category: "CAPSTONE 1",
    date: "Capstone 1 presentation",
    image: "/proposal-capstone1-2.jpg",
    description:
      "Sharing our Capstone 1 work with our evaluators and presenting the ideas and documentation behind our project.",
  },
  {
    id: 15,
    title: "Capstone 1 Team Photo",
    category: "TEAM PRESENTATION",
    date: "Capstone 1 presentation",
    image: "/proposal-capstone1-3.jpg",
    description:
      "A memorable team photo from our proposal and Capstone 1 presentation experience.",
  },
  {
    id: 16,
    title: "Presenting Our Proposed System",
    category: "PROJECT PRESENTATION",
    date: "Proposal and Capstone 1 presentation",
    image: "/proposal-capstone1-4.jpg",
    description:
      "A presentation moment with our project title displayed, capturing our team's preparation and progress during the proposal and Capstone 1 stage.",
  },
];

const allExperiences = [
  ...experiences,
  ...capstoneExperiences,
  ...proposalCapstoneOneExperiences,
];

function ExperienceImage({ src, alt, className = "" }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#252044] via-[#10182b] to-[#0b1222] p-6 text-center ${className}`}
      >
        <div>
          <FiMaximize2
            aria-hidden="true"
            className="mx-auto text-3xl text-violet-200"
          />
          <p className="mt-3 text-sm font-semibold text-white">
            Add your photo here
          </p>
          <p className="mt-1 break-all text-xs text-slate-400">
            {src}
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

function ExperienceCard({ item, onOpen, compact = false }) {
  return (
    <article className={`group ${compact ? "w-full max-w-none" : "w-[82vw] max-w-[340px] shrink-0 snap-start sm:w-[310px] lg:w-[330px]"} overflow-hidden rounded-2xl border border-white/10 bg-[#10182b] shadow-lg shadow-black/20 transition-all duration-500 hover:-translate-y-2 hover:border-violet-300/40 hover:shadow-xl hover:shadow-violet-950/20`}>
      <button
        type="button"
        onClick={() => onOpen(item)}
        aria-label={`Preview ${item.title}`}
        className="relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-cyan-300"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-[#0b1222]">
          <ExperienceImage
            src={item.image}
            alt={`${item.title} sample image`}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080d1b] via-[#080d1b]/10 to-transparent"
          />

          <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-[#080d1b]/80 px-3 py-1.5 text-[10px] font-bold tracking-[0.12em] text-cyan-100 backdrop-blur-md sm:text-xs">
            {item.category}
          </span>

          <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#080d1b]/75 text-white transition duration-300 group-hover:border-violet-300/40 group-hover:bg-violet-500/30">
            <FiMaximize2 aria-hidden="true" />
          </span>

          <div className="absolute bottom-4 left-4 right-4">
            <p className="text-xs font-medium text-cyan-100">
              Experience Gallery
            </p>
            <h3 className="mt-1 text-lg font-bold text-white">
              {item.title}
            </h3>
          </div>
        </div>
      </button>

      <div className="p-4 sm:p-5">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <FiCalendar
            aria-hidden="true"
            className="shrink-0 text-violet-300"
          />
          {item.date}
        </div>

        <p className="mt-3 min-h-12 text-sm leading-6 text-slate-400">
          {item.description}
        </p>

        <button
          type="button"
          onClick={() => onOpen(item)}
          className="mt-4 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-cyan-200 transition hover:text-violet-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
        >
          View Details
          <FiArrowRight aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export default function Experience() {
  const carouselRef = useRef(null);
  const capstoneCarouselRef = useRef(null);
  const proposalCarouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [capstoneActiveIndex, setCapstoneActiveIndex] = useState(0);
  const [proposalActiveIndex, setProposalActiveIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [selectedExperience, setSelectedExperience] = useState(null);

  const scrollCarousel = (direction) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const firstCard = carousel.firstElementChild;
    const cardWidth = firstCard
      ? firstCard.getBoundingClientRect().width
      : 300;

    const gap = 24;

    carousel.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: "smooth",
    });
  };

  const scrollCapstoneCarousel = (direction) => {
    const carousel = capstoneCarouselRef.current;
    if (!carousel) return;

    const firstCard = carousel.firstElementChild;
    const cardWidth = firstCard
      ? firstCard.getBoundingClientRect().width
      : 300;
    const gap = 24;

    carousel.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: "smooth",
    });
  };

  const handleCapstoneCarouselScroll = () => {
    const carousel = capstoneCarouselRef.current;
    if (!carousel) return;

    const cards = Array.from(carousel.children);
    if (!cards.length) return;

    const containerLeft = carousel.getBoundingClientRect().left;
    let closestIndex = 0;
    let closestDistance = Infinity;

    cards.forEach((card, index) => {
      const distance = Math.abs(
        card.getBoundingClientRect().left - containerLeft
      );
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setCapstoneActiveIndex(closestIndex);
  };

  const goToCapstoneExperience = (index) => {
    const card = capstoneCarouselRef.current?.children[index];
    card?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "start",
    });
  };

  const scrollProposalCarousel = (direction) => {
    const carousel = proposalCarouselRef.current;
    if (!carousel) return;

    const firstCard = carousel.firstElementChild;
    const cardWidth = firstCard
      ? firstCard.getBoundingClientRect().width
      : 300;
    const gap = 24;

    carousel.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: "smooth",
    });
  };

  const handleProposalCarouselScroll = () => {
    const carousel = proposalCarouselRef.current;
    if (!carousel) return;

    const cards = Array.from(carousel.children);
    if (!cards.length) return;

    const containerLeft = carousel.getBoundingClientRect().left;
    let closestIndex = 0;
    let closestDistance = Infinity;

    cards.forEach((card, index) => {
      const distance = Math.abs(
        card.getBoundingClientRect().left - containerLeft
      );
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setProposalActiveIndex(closestIndex);
  };

  const goToProposalExperience = (index) => {
    const card = proposalCarouselRef.current?.children[index];
    card?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "start",
    });
  };

  const handleCarouselScroll = () => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const cards = Array.from(carousel.children);
    if (!cards.length) return;

    const containerLeft = carousel.getBoundingClientRect().left;
    let closestIndex = 0;
    let closestDistance = Infinity;

    cards.forEach((card, index) => {
      const distance = Math.abs(
        card.getBoundingClientRect().left - containerLeft
      );

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  };

  const goToExperience = (index) => {
    const card = carouselRef.current?.children[index];

    card?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "start",
    });
  };

  useEffect(() => {
    if (!selectedExperience) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedExperience(null);
        return;
      }

      const currentIndex = allExperiences.findIndex(
        (item) => item.id === selectedExperience.id
      );

      if (event.key === "ArrowLeft") {
        setSelectedExperience(
          allExperiences[
            (currentIndex - 1 + allExperiences.length) % allExperiences.length
          ]
        );
      }

      if (event.key === "ArrowRight") {
        setSelectedExperience(
          allExperiences[(currentIndex + 1) % allExperiences.length]
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedExperience]);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-100px] top-24 -z-10 h-72 w-72 rounded-full bg-violet-600/[0.10] blur-[110px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-[-100px] -z-10 h-72 w-72 rounded-full bg-cyan-500/[0.07] blur-[110px]"
      />

      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
        <div
          className="flex flex-col items-center gap-6 text-center"
          data-aos="fade-up"
        >
          <div className="mx-auto w-full max-w-3xl">
            <span className="section-kicker">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-300" />
              Experience & Activities
            </span>

            <h2
              id="experience-heading"
              className="section-heading mt-3"
            >
              Moments That{" "}
              <span className="bg-gradient-to-r from-violet-300 via-fuchsia-200 to-cyan-300 bg-clip-text text-transparent">
                Matter
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              A visual journey through my academic projects,
              presentations, activities, and experiences as an IT
              student.
            </p>
          </div>

          <style>{`
            @keyframes provincial-title-sway {
              0% { transform: translateX(-12px); }
              100% { transform: translateX(12px); }
            }

            .provincial-title-animation {
              animation: provincial-title-sway 3.5s ease-in-out infinite alternate;
              will-change: transform;
            }

            @media (prefers-reduced-motion: reduce) {
              .provincial-title-animation {
                animation: none !important;
              }
            }
          `}</style>

        </div>

        {!showAll ? (
          <>
          <div className="mt-2 mb-8 overflow-hidden text-center" data-aos="fade-up">
            <h3 className="provincial-title-animation inline-block bg-gradient-to-r from-violet-300 via-fuchsia-200 to-cyan-300 bg-clip-text text-lg font-extrabold uppercase tracking-[0.12em] text-transparent sm:text-2xl">
              Provincial Pitching Competition
            </h3>
          </div>

          {!showAll && (
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Previous experience"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-200 transition hover:border-violet-300/40 hover:bg-violet-400/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
              >
                <FiChevronLeft size={21} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Next experience"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-300/25 bg-violet-400/[0.10] text-violet-100 transition hover:border-cyan-300/40 hover:bg-cyan-300/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
              >
                <FiChevronRight size={21} aria-hidden="true" />
              </button>
            </div>
          )}

            <div
              ref={carouselRef}
              onScroll={handleCarouselScroll}
              className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-6"
              data-aos="fade-up"
            >
              {experiences.map((item) => (
                <ExperienceCard
                  key={item.id}
                  item={item}
                  onOpen={setSelectedExperience}
                />
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {experiences.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goToExperience(index)}
                    aria-label={`Go to experience ${index + 1}`}
                    aria-current={activeIndex === index ? "true" : undefined}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      activeIndex === index
                        ? "w-8 bg-gradient-to-r from-violet-400 to-cyan-300"
                        : "w-2 bg-slate-600 hover:bg-slate-400"
                    }`}
                  />
                ))}
              </div>

              <p className="text-xs text-slate-500">
                Swipe or use the arrows to explore
              </p>
            </div>

        <section className="mt-20 w-full" aria-labelledby="capstone-gallery-heading">
          <div className="mb-8 overflow-hidden text-center" data-aos="fade-up">
            <h3
              id="capstone-gallery-heading"
              className="provincial-title-animation inline-block bg-gradient-to-r from-violet-300 via-fuchsia-200 to-cyan-300 bg-clip-text text-xl font-extrabold uppercase tracking-[0.10em] text-transparent sm:text-3xl"
            >
              Capstone Defended Presentation
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
              Moments from our capstone project defense, including our team photos,
              presentation, and live system demonstration.
            </p>
          </div>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => scrollCapstoneCarousel(-1)}
              aria-label="Previous capstone photo"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-200 transition hover:border-violet-300/40 hover:bg-violet-400/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              <FiChevronLeft size={21} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollCapstoneCarousel(1)}
              aria-label="Next capstone photo"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-300/25 bg-violet-400/[0.10] text-violet-100 transition hover:border-cyan-300/40 hover:bg-cyan-300/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              <FiChevronRight size={21} aria-hidden="true" />
            </button>
          </div>

          <div
            ref={capstoneCarouselRef}
            onScroll={handleCapstoneCarouselScroll}
            className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-6"
            data-aos="fade-up"
          >
            {capstoneExperiences.map((item) => (
              <ExperienceCard
                key={item.id}
                item={item}
                onOpen={setSelectedExperience}
              />
            ))}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {capstoneExperiences.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToCapstoneExperience(index)}
                  aria-label={`Go to capstone photo ${index + 1}`}
                  aria-current={capstoneActiveIndex === index ? "true" : undefined}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    capstoneActiveIndex === index
                      ? "w-8 bg-gradient-to-r from-violet-400 to-cyan-300"
                      : "w-2 bg-slate-600 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>
            <p className="text-xs text-slate-500">
              Swipe or use the arrows to explore
            </p>
          </div>
        </section>

        <section
          className="mt-20 w-full"
          aria-labelledby="proposal-capstone1-heading"
        >
          <div className="mb-8 overflow-hidden text-center" data-aos="fade-up">
            <h3
              id="proposal-capstone1-heading"
              className="provincial-title-animation inline-block bg-gradient-to-r from-violet-300 via-fuchsia-200 to-cyan-300 bg-clip-text text-xl font-extrabold uppercase tracking-[0.10em] text-transparent sm:text-3xl"
            >
              Proposal &amp; Capstone 1 Presentation
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
              Highlights from our project proposal and Capstone 1 presentation,
              including our team preparation and presentation moments.
            </p>
          </div>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => scrollProposalCarousel(-1)}
              aria-label="Previous proposal and Capstone 1 photo"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-200 transition hover:border-violet-300/40 hover:bg-violet-400/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              <FiChevronLeft size={21} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollProposalCarousel(1)}
              aria-label="Next proposal and Capstone 1 photo"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-300/25 bg-violet-400/[0.10] text-violet-100 transition hover:border-cyan-300/40 hover:bg-cyan-300/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              <FiChevronRight size={21} aria-hidden="true" />
            </button>
          </div>

          <div
            ref={proposalCarouselRef}
            onScroll={handleProposalCarouselScroll}
            className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-6"
            data-aos="fade-up"
          >
            {proposalCapstoneOneExperiences.map((item) => (
              <ExperienceCard
                key={item.id}
                item={item}
                onOpen={setSelectedExperience}
              />
            ))}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {proposalCapstoneOneExperiences.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToProposalExperience(index)}
                  aria-label={`Go to proposal and Capstone 1 photo ${index + 1}`}
                  aria-current={proposalActiveIndex === index ? "true" : undefined}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    proposalActiveIndex === index
                      ? "w-8 bg-gradient-to-r from-violet-400 to-cyan-300"
                      : "w-2 bg-slate-600 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>
            <p className="text-xs text-slate-500">
              Swipe or use the arrows to explore
            </p>
          </div>
        </section>
          </>
        ) : (
          <div className="mt-12 grid items-stretch gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {allExperiences.map((item, index) => (
              <div key={item.id} data-aos="fade-up" data-aos-delay={Math.min(index * 40, 240)}>
                <ExperienceCard item={item} onOpen={setSelectedExperience} compact />
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 flex justify-center" data-aos="fade-up">
          <button
            type="button"
            onClick={() => setShowAll((current) => !current)}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.025] px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-violet-300/35 hover:bg-violet-400/[0.06] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
          >
            {showAll ? "Show Featured Galleries" : "See All Experiences"}
            {showAll ? <FiArrowLeft aria-hidden="true" /> : <FiArrowRight aria-hidden="true" />}
          </button>
        </div>
      </div>

      {selectedExperience && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#050816]/90 p-4 backdrop-blur-md sm:p-8"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedExperience(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="experience-modal-title"
            className="my-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-[#10182b] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] p-4 sm:p-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-cyan-200">
                  Experience Preview
                </p>

                <h3
                  id="experience-modal-title"
                  className="mt-2 text-xl font-bold text-white"
                >
                  {selectedExperience.title}
                </h3>

                <p className="mt-1 text-sm text-slate-400">
                  {selectedExperience.category}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedExperience(null)}
                aria-label="Close preview"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 text-slate-300 transition hover:border-violet-300/40 hover:bg-violet-400/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
              >
                <FiX size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="bg-[#080d1b] p-3 sm:p-5">
              <ExperienceImage
                src={selectedExperience.image}
                alt={selectedExperience.title}
                className="mx-auto max-h-[60vh] w-full rounded-xl object-contain"
              />
            </div>

            <div className="p-5 sm:p-6">
              <p className="text-sm leading-7 text-slate-300">
                {selectedExperience.description}
              </p>

              <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                <FiCalendar aria-hidden="true" />
                {selectedExperience.date}
              </div>

              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    const currentIndex = allExperiences.findIndex(
                      (item) => item.id === selectedExperience.id
                    );

                    setSelectedExperience(
                      allExperiences[
                        (currentIndex + 1) % allExperiences.length
                      ]
                    );
                  }}
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/30 hover:text-cyan-200"
                >
                  Next Experience
                  <FiArrowRight aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
