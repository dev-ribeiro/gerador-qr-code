import { type RefObject } from "react";

export function useDownloadQrCode(ref: RefObject<HTMLDivElement | null>) {
    const download = (filename = "qrcode.png") => {
        const svg = ref.current?.querySelector("svg");
        if (!svg) return;

        const svgData = new XMLSerializer().serializeToString(svg);
        const canvas = document.createElement("canvas");
        const size = 200;
        const padding = 10;
        canvas.width = size + padding * 2;
        canvas.height = size + padding * 2;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = new Image();
        const svgBlob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
        const url = URL.createObjectURL(svgBlob);

        img.onload = () => {
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, padding, padding, size, size);
            URL.revokeObjectURL(url);

            const pngUrl = canvas.toDataURL("image/png");
            const anchor = document.createElement("a");
            anchor.href = pngUrl;
            anchor.download = filename;
            anchor.click();
        };

        img.src = url;
    };

    return { download };
}
