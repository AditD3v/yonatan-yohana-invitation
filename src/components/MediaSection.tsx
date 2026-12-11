import {
    useEffect,
    useRef,
    useState,
    type CSSProperties,
} from "react";

import {
    MapPin,
    AlertCircle,
} from "lucide-react";

import Countdown from "./Countdown";

import {
    wedding,
    type Section,
} from "../config";

type MediaSectionProps = {
    section: Section;
    enabled: boolean;
};

export default function MediaSection({
    section,
    enabled,
}: MediaSectionProps) {

    const sectionRef =
        useRef<HTMLElement>(null);

    const videoRef =
        useRef<HTMLVideoElement>(null);

    const [shouldLoad, setShouldLoad] =
        useState(false);

    const [loaded, setLoaded] =
        useState(false);

    const [failed, setFailed] =
        useState(false);

    /* =====================================
       LAZY LOAD VIDEO
    ===================================== */

    useEffect(() => {
        const element =
            sectionRef.current;

        if (!element || !enabled) return;

        if (!("IntersectionObserver" in window)) {
            setShouldLoad(true);

            return;
        }

        const observer =
            new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        setShouldLoad(true);

                        observer.disconnect();
                    }
                },
                {
                    rootMargin: "600px 0px",
                }
            );

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, [enabled]);

    /* =====================================
       VIDEO PLAYBACK
    ===================================== */

    useEffect(() => {
        const element =
            sectionRef.current;

        const video =
            videoRef.current;

        if (
            !element ||
            !video ||
            !shouldLoad ||
            failed
        ) {
            return;
        }

        let visible = false;

        function updatePlayback() {
            if (
                visible &&
                enabled &&
                !document.hidden
            ) {
                void video?.play().catch(() => { });
            } else {
                video?.pause();
            }
        }

        if (!("IntersectionObserver" in window)) {
            visible = true;

            element.classList.add("entered");

            updatePlayback();

            return () => {
                video.pause();
            };
        }

        const observer =
            new IntersectionObserver(
                ([entry]) => {
                    visible =
                        entry.isIntersecting &&
                        entry.intersectionRatio >= 0.25;

                    if (visible) {
                        element.classList.add(
                            "entered"
                        );
                    }

                    updatePlayback();
                },
                {
                    threshold: [0, 0.25, 0.6],
                }
            );

        observer.observe(element);

        document.addEventListener(
            "visibilitychange",
            updatePlayback
        );

        return () => {
            observer.disconnect();

            video.pause();

            document.removeEventListener(
                "visibilitychange",
                updatePlayback
            );
        };
    }, [enabled, shouldLoad, failed]);

    /* =====================================
       OVERLAY POSITION
    ===================================== */

    const overlayStyle:
        CSSProperties | undefined =
        section.overlayPosition
            ? {
                left:
                    `${section.overlayPosition.x}%`,

                top:
                    `${section.overlayPosition.y}%`,

                width:
                    `${section.overlayPosition.width}%`,
            }
            : undefined;

    const mapsUrl =
        section.mapsUrl ||
        wedding.event.akad.mapsUrl;

    /* =====================================
       RENDER
    ===================================== */

    return (
        <section
            ref={sectionRef}
            id={section.id}
            aria-label={section.label}
            className="media-section"
            style={{
                backgroundImage:
                    section.background ||
                        wedding.background
                        ? `url("${section.background || wedding.background}")`
                        : "none",
            }}
        >
            <div className="media-wrapper">

                {!loaded && !failed && (
                    <div className="video-loading">
                        <div className="loading-spinner" />
                    </div>
                )}

                {shouldLoad && !failed && (
                    <video
                        ref={videoRef}
                        src={section.video}
                        className={
                            `media-video ${loaded
                                ? "video-ready"
                                : ""
                            }`
                        }
                        muted
                        loop
                        playsInline
                        preload="auto"
                        disablePictureInPicture
                        disableRemotePlayback
                        onLoadedData={() =>
                            setLoaded(true)
                        }
                        onError={() =>
                            setFailed(true)
                        }
                    />
                )}

                {/* =====================================
                    VIDEO FALLBACK
                ===================================== */}

                {failed && (
                    <div className="video-error">

                        <AlertCircle size={26} />

                        <h2>
                            {section.label}
                        </h2>

                        {section.id === "home" && (
                            <>
                                <h2>
                                    {wedding.couple}
                                </h2>

                                <p>
                                    {wedding.date}
                                </p>
                            </>
                        )}

                        {section.id === "quote" && (
                            <>
                                <p>
                                    Matius 19:6
                                </p>

                                <p>
                                    Apa yang telah
                                    dipersatukan Allah,
                                    tidak boleh diceraikan
                                    manusia.
                                </p>
                            </>
                        )}

                        {section.id === "couple" && (
                            <>
                                <h2>
                                    {wedding.groom.name}
                                </h2>

                                <p>
                                    {wedding.groom.description}
                                </p>

                                <p>
                                    {wedding.groom.parents}
                                </p>

                                <h2>&amp;</h2>

                                <h2>
                                    {wedding.bride.name}
                                </h2>

                                <p>
                                    {wedding.bride.description}
                                </p>

                                <p>
                                    {wedding.bride.parents}
                                </p>
                            </>
                        )}

                        {section.id === "event" && (
                            <>
                                <p>
                                    {wedding.date}
                                </p>

                                <p>
                                    Holy Matrimony
                                </p>

                                <p>
                                    {wedding.event.akad.time}
                                </p>
                            </>
                        )}

                        {section.id === "location" && (
                            <>
                                <h2>
                                    {wedding.event.akad.venue}
                                </h2>

                                <p>
                                    {wedding.event.akad.address}
                                </p>
                            </>
                        )}

                        {section.id === "closing" && (
                            <>
                                <p>
                                    Terima kasih atas
                                    kehadiran dan doa restu Anda.
                                </p>

                                <h2>
                                    {wedding.couple}
                                </h2>
                            </>
                        )}
                    </div>
                )}

                {/* =====================================
                    EVENT OVERLAY
                ===================================== */}

                {section.overlay === "countdown" && (
                    <div
                        className={`media-overlay event-overlay ${failed ? "overlay-fallback" : ""
                            }`}
                        style={overlayStyle}
                    >
                        <div className="event-reception">
                            <strong>
                                Wedding Reception
                            </strong>

                            <span>
                                {wedding.event.reception.time}
                            </span>
                        </div>

                        <Countdown />

                        {wedding.dressCode.enabled && (
                            <div className="event-dress-code">

                                <span>
                                    Dress Code
                                </span>

                                <div className="dress-code-colors">
                                    {wedding.dressCode.colors.map(
                                        (color) => (
                                            <div
                                                className="dress-code-color"
                                                key={color.name}
                                            >
                                                <span
                                                    className="dress-color-swatch"
                                                    style={{
                                                        backgroundColor:
                                                            color.hex,
                                                    }}
                                                />

                                                <small>
                                                    {color.name}
                                                </small>
                                            </div>
                                        )
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* =====================================
                    MAPS OVERLAY
                ===================================== */}

                {section.overlay === "maps" && (
                    <div
                        className={`media-overlay ${failed ? "overlay-fallback" : ""
                            }`}
                        style={overlayStyle}
                    >
                        <a
                            href={mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="maps-button"
                        >
                            <MapPin size={16} />

                            {section.mapsButtonText ||
                                "Lihat Lokasi"}
                        </a>
                    </div>
                )}

            </div>
        </section>
    );
}