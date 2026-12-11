export type OverlayPosition = {
    x: number;
    y: number;
    width: number;
};

export type Section = {
    id: string;
    label: string;

    type:
        | "video"
        | "gift"
        | "gallery"
        | "rsvp";

    video?: string;
    background?: string;
    aspectRatio?: number;

    overlay?:
        | "countdown"
        | "maps";

    overlayPosition?: OverlayPosition;

    mapsUrl?: string;
    mapsButtonText?: string;
};

export type BankAccount = {
    bank: string;
    number: string;
    name: string;
};

export type NavigationIcon =
    | "home"
    | "couple"
    | "event"
    | "location"
    | "gallery"
    | "gift"
    | "rsvp";

export type NavigationItem = {
    id: string;
    label: string;
    icon: NavigationIcon;
};

const mapsUrl =
    "https://share.google/uAVEiduLlVI8Caa7I";

export const wedding = {
    /* =====================================
       GENERAL INFORMATION
    ===================================== */

    couple: "Yonatan & Yohana",

    date: "Sabtu, 19 Desember 2026",

    target: "2026-12-19T10:00:00+07:00",

    background: "",

    cover: "/assets/images/share-cover.jpeg",

    /* =====================================
       BRIDE INFORMATION
    ===================================== */

    bride: {
        nickname: "Yohana",

        name: "YohanaThalia Sarbunan",

        parents:
            "Bapak Meiky Hendri Sarbunan & Ibu Gustina Siregar",

        description: "Putri pertama",
    },

    /* =====================================
       GROOM INFORMATION
    ===================================== */

    groom: {
        nickname: "Yonatan",

        name: "Yonatan Riyadhi",

        parents:
            "Bapak Aris Riyadi & Ibu Hadiyah Sariyatmi",

        description: "Putra ketiga",
    },

    /* =====================================
       THEME

       Vintage Chocolate Brown
    ===================================== */

    theme: {
        primary: "#362419",

        secondary: "#50392B",

        background: "#362419",

        text: "#F6EFE5",

        accent: "#BBA58D",

        active: "#E9D6BD",

        border: "#A88F75",

        inputBackground: "#F6EFE5",

        inputText: "#362419",

        navigation: "#362419",

        navigationText: "#F6EFE5",

        button: "#F6EFE5",

        buttonText: "#362419",

        maxWidth: "480px",
    },

    /* =====================================
       OPENING
    ===================================== */

    opening: {
        enabled: true,

        video: "/assets/videos/IMG_01.mp4",

        aspectRatio: 9 / 16,

        guestPrefix:
            "Kepada Yth. Bapak/Ibu/Saudara/i",

        defaultGuest: "Tamu Undangan",

        buttonText: "Buka Undangan",

        position: {
            x: 50,
            y: 88,
            width: 90,
        },
    },

    /* =====================================
       BACKGROUND MUSIC
    ===================================== */

    music: {
        enabled: true,

        src: "/assets/audio/Youre_Still_The_One.mp3",

        title: "You're Still The One",

        volume: 0.7,

        // Mulai dari menit 00:25
        startAt: 25,

        loop: true,
    },

    /* =====================================
       WEDDING EVENT

       Property akad tetap dipertahankan
       untuk kompatibilitas master template.
       Label yang ditampilkan adalah
       Holy Matrimony.
    ===================================== */

    event: {
        akad: {
            title: "Holy Matrimony",

            date: "Sabtu, 19 Desember 2026",

            time: "10.00 WIB - Selesai",

            venue:
                "GBI Musi Palem Indah - Ruang Bethany",

            address:
                "Jl. MP. Mangkunegara, Komp. Musi Palem Indah No. 1, 8 Ilir, Kec. Ilir Timur II, Kota Palembang, Sumatera Selatan.",

            mapsUrl,
        },

        reception: {
            title: "Wedding Reception",

            date: "Sabtu, 19 Desember 2026",

            time: "12.00 WIB",

            venue: "GBI MPI Palembang",

            address:
                "Jl. MP. Mangkunegara, Komp. Musi Palem Indah No. 1, 8 Ilir, Kec. Ilir Timur II, Kota Palembang, Sumatera Selatan.",

            mapsUrl,
        },
    },

    /* =====================================
       DRESS CODE
    ===================================== */

    dressCode: {
        enabled: true,

        title: "Dress Code",

        description: "Sage & Pink",

        colors: [
            {
                name: "Sage",
                hex: "#9DA68B",
            },
            {
                name: "Pink",
                hex: "#D3A5AC",
            },
        ],
    },

    /* =====================================
       DYNAMIC SECTIONS
    ===================================== */

    sections: [
        {
            id: "home",

            label: "Home",

            type: "video",

            video: "/assets/videos/IMG_02.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "quote",

            label: "Wedding Quote",

            type: "video",

            video: "/assets/videos/IMG_03.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "couple",

            label: "Bride & Groom",

            type: "video",

            video: "/assets/videos/IMG_04.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "event",

            label: "The Celebration",

            type: "video",

            video: "/assets/videos/IMG_05.mp4",

            aspectRatio: 9 / 16,

            overlay: "countdown",

            overlayPosition: {
                x: 50,
                y: 73,
                width: 70,
            },
        },

        {
            id: "location",

            label: "Wedding Location",

            type: "video",

            video: "/assets/videos/IMG_06.mp4",

            aspectRatio: 9 / 16,

            overlay: "maps",

            mapsUrl,

            mapsButtonText: "Lihat Lokasi",

            overlayPosition: {
                x: 50,
                y: 76,
                width: 50,
            },
        },

        {
            id: "gift",

            label: "Wedding Gift",

            type: "gift",
        },

        {
            id: "closing",

            label: "Closing",

            type: "video",

            video: "/assets/videos/IMG_07.mp4",

            aspectRatio: 9 / 16,
        },
    ] as Section[],

    /* =====================================
       PHOTO GALLERY - DISABLED
    ===================================== */

    gallery: [] as string[],

    /* =====================================
       WEDDING GIFT
    ===================================== */

    accounts: [
        {
            bank: "BNI",

            number: "1950273377",

            name: "Yohanathalia S",
        },

        {
            bank: "BCA",

            number: "1140397110",

            name: "Yonatan Riyadhi",
        },
    ] as BankAccount[],

    gift: {
        enabled: true,

        title: "Wedding Gift",

        description:
            "Kehadiran dan doa restu Anda merupakan hadiah terindah bagi kami. Namun, apabila Anda ingin memberikan tanda kasih, dapat melalui rekening berikut.",

        address: "",

        recipient: "",

        showAddress: false,

        defaultExpanded: false,
    },

    /* =====================================
       BOTTOM NAVIGATION

       Tanpa Gallery dan RSVP
    ===================================== */

    navigation: {
        enabled: true,

        items: [
            {
                id: "home",

                label: "Home",

                icon: "home",
            },

            {
                id: "couple",

                label: "Couple",

                icon: "couple",
            },

            {
                id: "event",

                label: "Event",

                icon: "event",
            },

            {
                id: "location",

                label: "Map",

                icon: "location",
            },

            {
                id: "gift",

                label: "Gift",

                icon: "gift",
            },
        ] as NavigationItem[],

        aliases: {
            quote: "home",

            closing: "home",
        } as Record<string, string>,
    },

    /* =====================================
       RSVP - DISABLED

       Dipertahankan sebagai konfigurasi
       agar kompatibel dengan master.
       Tidak ada request API.
    ===================================== */

    rsvp: {
        enabled: false,

        apiUrl: "",

        title: "",

        wishesTitle: "",

        maxGuests: 5,

        submitText: "",
    },
};