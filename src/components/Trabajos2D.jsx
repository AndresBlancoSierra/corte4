import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { trabajos2D, trabajos2DPositions } from "../constants/index.js";
import {useMediaQuery} from "react-responsive";

const Trabajos2D = () => {
    const isMobile = useMediaQuery({ query: "(max-width: 1024px)" });
    const sectionRef = useRef(null);

    useGSAP(
        () => {
            const sectionEl = sectionRef.current;
            if (!sectionEl) return;

            // Text Animation
            gsap.fromTo(
                ".content-trabajos p",
                { opacity: 0, y: 10 },
                {
                    opacity: 1,
                    y: 0,
                    ease: "power1.out",
                    scrollTrigger: {
                        trigger: ".content-trabajos p",
                        start: "top bottom",
                        end: "top center",
                        scrub: true,
                        invalidateOnRefresh: true,
                    },
                }
            );

            if (isMobile) return;

            // Media Positioning Timeline
            const tl = gsap.timeline({
                defaults: { duration: 2, ease: "power1.inOut", overwrite: "auto" },
                scrollTrigger: {
                    trigger: sectionEl,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1,
                    invalidateOnRefresh: true,
                },
            });

            // Position Each Trabajo 2D Media
            trabajos2DPositions.forEach((item) => {
                const selector = `.${item.id}`;
                const vars = {};

                if (typeof item.left === "number") vars.left = `${item.left}%`;
                if (typeof item.right === "number") vars.right = `${item.right}%`;
                if (typeof item.bottom === "number") vars.bottom = `${item.bottom}%`;

                if (item.transform) vars.transform = item.transform;
                if (item.zIndex !== undefined) vars.zIndex = item.zIndex;

                tl.to(selector, vars, 0);
            });
        },
        { scope: sectionRef, dependencies: [isMobile] }
    );

    return (
        <section id="trabajos-2d" ref={sectionRef}>

             <div className="wrapper">
                {trabajos2D.map((item) => (
                    <div key={item.id} className={`media-item ${item.id}`}>
                        {item.type === "video" ? (
                            <video 
                                src={item.src} 
                                className="media-content"
                                autoPlay 
                                muted 
                                loop 
                                playsInline
                            />
                        ) : (
                            <img
                                src={item.src}
                                className="media-content"
                                alt={item.title}
                            />
                        )}
                        <div className="media-info">
                            <h4>{item.title}</h4>
                            <p>{item.description}</p>
                        </div>
                    </div>
                ))}
             </div>

            <div className="content-trabajos">
                <p>
                    Colección de proyectos de animación 2D que demuestran mi versatilidad técnica 
                    y creativa en el campo del motion design. Cada trabajo representa{" "}
                    <span className="text-white">
                        un enfoque único en la narrativa visual y la expresividad del movimiento.
                    </span>{" "}
                    Desde animaciones frame-by-frame hasta motion graphics complejos, estos 
                    proyectos muestran mi capacidad para adaptar diferentes estilos y técnicas 
                    según los requerimientos de cada concepto, siempre buscando la máxima 
                    calidad y coherencia visual en cada producción.
                </p>
            </div>
        </section>
    )
}

export default Trabajos2D