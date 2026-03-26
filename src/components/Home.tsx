import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const Home = () => {
  const bgRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const heading1Ref = useRef<HTMLHeadingElement>(null);
  const heading2Ref = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Animate text elements on mount
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      heading1Ref.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1 },
    )
      .fromTo(
        heading2Ref.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1 },
        "-=0.7",
      )
      .fromTo(
        paragraphRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        "-=0.6",
      )
      .fromTo(
        buttonRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.6 },
        "-=0.4",
      );

    // Animate background entrance
    gsap.fromTo(
      bgRef.current,
      { opacity: 0, scale: 1.1 },
      {
        opacity: 1,
        scale: 1,
        duration: 1.5,
        ease: "power2.out",
        delay: 0.5, // Delay background animation
      },
    );

    // Background animation handlers
    const handleMouseMove = (e: MouseEvent) => {
      if (!bgRef.current || !containerRef.current) return;

      const container = containerRef.current.getBoundingClientRect();
      const mouseX = e.clientX - container.left;
      const containerWidth = container.width;

      const position = (mouseX / containerWidth - 0.5) * 2;
      const translateX = position * 10;
      const scaleX = 1 + Math.abs(position) * 0.15;

      gsap.to(bgRef.current, {
        x: `${translateX}%`,
        scaleX: scaleX,
        duration: 0.6,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      if (!bgRef.current) return;

      gsap.to(bgRef.current, {
        x: "0%",
        scaleX: 1,
        duration: 0.8,
        ease: "power2.out",
      });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
      container.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      if (container) {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-screen relative overflow-hidden w-full bg-[#171B35] "
    >
      <div
        ref={bgRef}
        className="absolute inset-0 home-bg w-full"
        style={{ transformOrigin: "center center", opacity: 0 }}
      ></div>
      <div className="absolute inset-0 gradient-bg opacity-5"></div>
      <div>
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center">
          <div className="flex flex-col gap-4 mt-16 items-center">
            <h1
              ref={heading1Ref}
              className="text-4xl md:text-6xl font-bold z-10 font-family-display"
            >
              See Every Device.
            </h1>
            <h1
              ref={heading2Ref}
              className="text-4xl md:text-6xl font-bold mb-4 font-family-display"
            >
              Secure <b className="gradient-text text-shadow-2xs">Your</b>{" "}
              Network.
            </h1>
            <p
              ref={paragraphRef}
              className="font-medium md:text-md text-sm  max-w-2xl"
            >
              Next-generation IoT management with agentless discovery and Zero
              Trust Architecture. Built for the modern technical vanguard.
            </p>

            <div className="flex justify-center">
              <button
                ref={buttonRef}
                className="px-6 py-3 bg-yellow-400 hover:bg-yellow-500 transition w-40 text-white font-bold text-center rounded-4xl"
              >
                Join Beta
              </button>
            </div>

            <div className="-mt-7 max-w-4xl mx-auto px-6 py-12 z-10 relative  rounded-3xl  object-cover">
              <img src="/dashboard2.png" alt="" />
            </div>
          </div>
        </div>
      </div>

      <div className="  w-full h-1/2 absolute bottom-0 left-0 z-100 blend-gradient">

      </div>
    </div>
  );
};

export default Home;
