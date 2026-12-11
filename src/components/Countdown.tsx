import {
    useEffect,
    useState,
} from "react";

import { wedding } from "../config";

function getRemainingTime(): number {
    const target =
        Date.parse(wedding.target);

    if (!Number.isFinite(target)) {
        return 0;
    }

    return Math.max(
        0,
        Math.floor(
            (target - Date.now()) / 1000
        )
    );
}

export default function Countdown() {
    const [remaining, setRemaining] =
        useState(getRemainingTime);

    useEffect(() => {
        const interval =
            window.setInterval(() => {
                setRemaining(
                    getRemainingTime()
                );
            }, 1000);

        return () => {
            window.clearInterval(interval);
        };
    }, []);

    const values = [
        Math.floor(remaining / 86400),

        Math.floor(remaining / 3600) % 24,

        Math.floor(remaining / 60) % 60,

        remaining % 60,
    ];

    const labels = [
        "Hari",
        "Jam",
        "Menit",
        "Detik",
    ];

    return (
        <div
            className="countdown"
            aria-label="Hitung mundur pernikahan"
        >
            {values.map((value, index) => (
                <div
                    key={labels[index]}
                    className="countdown-item"
                >
                    <strong>
                        {String(value).padStart(
                            2,
                            "0"
                        )}
                    </strong>

                    <small>
                        {labels[index]}
                    </small>
                </div>
            ))}
        </div>
    );
}