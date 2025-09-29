import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useState, useEffect, useRef } from "react";
import MobileComp from "./components/MobileComp";
gsap.registerPlugin(ScrollTrigger);

function App() {
  const [isActive, setIsActive] = useState(true);
  const textRefs = useRef([]);
  const containerRef = useRef(null);
  const liRefs = useRef([]);
  const [liHeights, setLiHeights] = useState([]);
  const pRef = useRef(null); 

  const addToLiRefs = (el) => {
    if (el && !liRefs.current.includes(el)) {
      liRefs.current.push(el);
    }
  };

  useEffect(() => {
    const calculateHeights = () => {
      const heights = liRefs.current.map(
        (el) => el?.getBoundingClientRect().height || 0
      );
      setLiHeights(heights);
    };

    calculateHeights();

    window.addEventListener("resize", calculateHeights);
    return () => window.removeEventListener("resize", calculateHeights);
  }, []);

  useEffect(() => {
    if (liHeights.length > 0) {
      console.log("Dynamic li heights:", liHeights);
    }
  }, [liHeights]);

  const backers = [
    { id: 1, name: "YZiLabs", imgUrl: "/img/logo-1.webp" },
    { id: 2, name: "Coinbase Ventures", imgUrl: "/img/logo-2.webp" },
    { id: 3, name: "Pantera Capital", imgUrl: "/img/logo-3.webp" },
    { id: 4, name: "DeFiance Capital", imgUrl: "/img/logo-4.webp" },
    { id: 5, name: "Animoca Brands", imgUrl: "/img/logo-5.webp" },
    { id: 6, name: "SkyVision Capital", imgUrl: "/img/logo-6.webp" },
    { id: 7, name: "Play Venture", imgUrl: "/img/logo-7.webp" },
    { id: 8, name: "Vessel Capital", imgUrl: "/img/logo-6.webp" },
    { id: 9, name: "Arche Fund", imgUrl: "/img/logo-7.webp" },
  ];

  useEffect(() => {
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

    if (pRef.current) {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top 60%",
        end: "bottom 80%",
        pin: pRef.current,
        pinSpacing: false,
        markers: false, 
      });
    }

    textRefs.current.forEach((textElement, index) => {
      if (!textElement) return;

      gsap.set(textElement, {
        color: "#6b7280",
        opacity: 0.6,
      });

      const imageElements = containerRef.current?.querySelectorAll("img");
      if (imageElements) {
        gsap.set(imageElements, { opacity: 0 });
      }

      gsap.to(textElement, {
        color: "#ecfe66",
        opacity: 1,
        duration: 0.3,
        scrollTrigger: {
          trigger: textElement,
          start: "top 60%",
          end: "top 50%",
          toggleActions: "play reverse play reverse",
          markers: false,
          onEnter: () => {
            textRefs.current.forEach((el, i) => {
              if (el && el !== textElement) {
                gsap.to(el, {
                  color: "#6b7280",
                  opacity: 0.6,
                  duration: 0.3,
                });
              }
            });

            textRefs.current.forEach((el, i) => {
              const image = el.parentElement?.querySelector("img");
              if (image) {
                if (el === textElement) {
                  gsap.to(image, { opacity: 1, duration: 0.3 });
                } else {
                  gsap.to(image, { opacity: 0, duration: 0.3 });
                }
              }
            });
          },
          onEnterBack: () => {
            textRefs.current.forEach((el, i) => {
              if (el && el !== textElement) {
                gsap.to(el, {
                  color: "#6b7280",
                  opacity: 0.6,
                  duration: 0.3,
                });
              }
            });

            textRefs.current.forEach((el, i) => {
              const image = el.parentElement?.querySelector("img");
              if (image) {
                if (el === textElement) {
                  gsap.to(image, { opacity: 1, duration: 0.3 });
                } else {
                  gsap.to(image, { opacity: 0, duration: 0.3 });
                }
              }
            });
          },
          onLeave: () => {
            textRefs.current.forEach((el, i) => {
              if (el && el !== textElement) {
                gsap.to(el, {
                  color: "#6b7280",
                  opacity: 0.6,
                  duration: 0.3,
                });
              }
            });
          },
          onLeaveBack: () => {
            textRefs.current.forEach((el, i) => {
              if (el && el !== textElement) {
                gsap.to(el, {
                  color: "#6b7280",
                  opacity: 0.6,
                  duration: 0.3,
                });
              }
            });
          },
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const addToTextRefs = (el) => {
    if (el && !textRefs.current.includes(el)) {
      textRefs.current.push(el);
    }
  };

  return (
    <>
      <section className="min-h-screen bg-black max-md:hidden flex justify-center items-center">
        <h1 className="text-white font-bayon text-[4vw]">Hero</h1>
      </section>
      <div className="px-[4vw] flex max-md:hidden">
        <div className="h-full w-full flex-1/2"></div>
        <div className="h-full w-full flex-1/2 py-[2vw]">
        <h1 className="text-[4vw]  font-bayon !text-white">our partners</h1>
        </div>
      </div>
      <section
        className="px-[4vw] bg-black flex max-md:hidden"
        ref={containerRef}
      >
        <div className="flex-1/2">
          <p
            ref={pRef}
            className="max-w-[70%] font-medium mb-8 text-white text-[1.2vw]"
          >
            Our partners{" "}
            <span className="!text-neutral-600">
              include top-tier VCs, funds, and companies, providing expertise,
              network and resources to fuel our project's success.
            </span>
          </p>
        </div>

        <ul className="flex-1/2">
          {backers.map((b) => (
            <li
              ref={addToLiRefs}
              key={b.id}
              className="flex items-center gap-4 text-[4vw] leading-[4vw] font-bold justify-between py-4 border-b border-neutral-800 last:border-b-0"
            >
              <span
                ref={addToTextRefs}
                className="font-bayon transition-colors duration-300"
              >
                <span className="uppercase text-[0.8vw] font-light !text-neutral-600">
                  Backers
                </span>{" "}
                {b.name}
              </span>
              <img
                src={b.imgUrl}
                alt={b.name}
                className="h-10 w-auto object-contain transition-opacity duration-300 opacity-0"
              />
            </li>
          ))}
        </ul>
      </section>
      <MobileComp />
            <section className="min-h-screen bg-black max-md:hidden flex justify-center items-center">
        <h1 className="text-white font-bayon text-[4vw]">footer</h1>
      </section>
    </>
  );
}

export default App;
