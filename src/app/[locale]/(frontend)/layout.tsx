import Navbar from "@/components/Navbar";
import NavMobile from "@/components/NavMobile";
import Footer from "@/components/Footer";

export default function FrontendLayout({
                                           children,
                                       }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <Navbar/>
            <NavMobile/>
            {children}
            <Footer/>
        </>
    );
}
