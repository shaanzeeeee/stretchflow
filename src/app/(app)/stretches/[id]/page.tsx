import { stretches } from "@/lib/data/stretches";
import { notFound } from "next/navigation";
import StretchDetailClient from "@/components/StretchDetailClient";

export function generateStaticParams() {
    return stretches.map((s) => ({ id: s.id }));
}

export default async function StretchDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const stretch = stretches.find((s) => s.id === id);

    if (!stretch) {
        notFound();
    }

    return <StretchDetailClient stretch={stretch} />;
}
