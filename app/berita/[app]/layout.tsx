import { ReactNode } from "react";
import Sidebar from "@/components/sidebar";

type Props = { children: ReactNode };

export default function BeritaAppLayout({ children }: Props) {
    return (
        <Sidebar title="Berita">
            {children}
        </Sidebar>
    );
}