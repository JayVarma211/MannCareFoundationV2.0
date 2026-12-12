import PageHero from "../../components/PageHero";
import DonateSection from "../../components/DonateSection";
import { img } from "../../utils/images";

export default function DonateOnline() {
  return (
    <>
      <PageHero desktop={img("/projects/eee.jpeg")} mobile={img("/get-involved/mobile-slide3.jpeg")} alt="Donate Online" className="md:h-[85vh]" />
      <DonateSection />
    </>
  );
}
