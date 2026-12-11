import { DepartmentPage } from "@/components/site/DepartmentPage";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return pageMetadata("/rehabilitation");
}

export default function RehabilitationPage() {
  return (
    <DepartmentPage
      slug="rehabilitation"
      accent="teal"
      appointmentDept="Rehabilitation"
      blocks={[
        {
          title: "Child neuro rehabilitation in Latur",
          intro: "Therapy-based support for children with neurological and developmental conditions, working with paediatric neurologist Dr. Pranita N. Bhosale.",
          points: [
            "Children with cerebral palsy",
            "Children with developmental delay",
            "Children with muscular dystrophy or other muscle weakness conditions",
            "Children with delayed speech, autism or attention concerns who need therapy support",
            "Recovery of skills after neurological illness",
            "Guidance for parents on exercises and activities at home",
          ],
        },
        {
          title: "How a rehabilitation programme works",
          points: [
            "Assessment of your child's current abilities and goals",
            "A personalised therapy plan",
            "Regular sessions with progress reviews",
            "Home exercise guidance for parents and families",
          ],
        },
        {
          title: "Other rehabilitation services",
          intro: "Physiotherapy, orthopedic rehabilitation and occupational & speech therapy are being confirmed with the hospital. Please call before your visit to check availability.",
          points: [
            "Physiotherapy (availability to be confirmed)",
            "Orthopedic rehabilitation after fractures or surgery (availability to be confirmed)",
            "Occupational & speech therapy (availability to be confirmed)",
          ],
        },
      ]}
      related={[
        { href: "/services/child-neuro-rehabilitation", label: "Child neuro rehabilitation: what to expect" },
        { href: "/paediatric-neurology", label: "Paediatric Neurology & Epilepsy" },
        { href: "/doctors/dr-pranita-bhosale", label: "Dr. Pranita N. Bhosale" },
        { href: "/orthopedic-care", label: "Orthopedic & Joint Care" },
        { href: "/facilities", label: "Facilities" },
      ]}
    />
  );
}
