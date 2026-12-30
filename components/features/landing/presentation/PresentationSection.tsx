import { Dessin } from "./Dessin";
import { dessinData, dessinMedineData } from "@/data";

const PresentationSection = () => (
  <>
    <Dessin {...dessinData} className="bg-white" />
    <Dessin {...dessinMedineData} className="bg-[#F7F5F1]" reverseOrder />
  </>
);

export default PresentationSection;
