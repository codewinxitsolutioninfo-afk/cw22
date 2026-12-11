import { DepartmentPage } from "@/components/site/DepartmentPage";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return pageMetadata("/orthopedic-care");
}

export default function OrthopedicPage() {
  return (
    <DepartmentPage
      slug="orthopedic-care"
      accent="green"
      appointmentDept="Orthopedic & Joint Care"
      blocks={[
        {
          title: "Conditions treated by our orthopedic surgeon",
          intro: "Dr. Nanasaheb Bhosale (MBBS, MS Orthopaedics, Fellowship in Sports Medicine & Joint Replacement, Mumbai) evaluates and treats:",
          points: [
            "Fractures, dislocations and injuries after accidents and falls",
            "Arthritis and long-standing joint pain, including knee osteoarthritis",
            "Back and neck pain and other spine disorders",
            "Knee ligament and meniscus injuries, including arthroscopic knee surgery",
            "Sports and activity-related injuries to muscles, ligaments and tendons",
            "Advanced joint damage that may need joint replacement",
          ],
        },
        {
          title: "When should you see an orthopedic doctor in Latur?",
          intro: "Book an orthopedic consultation if you notice any of the following:",
          points: [
            "Knee, hip or shoulder pain lasting more than a few weeks",
            "Pain, swelling or difficulty moving after a fall or injury",
            "A suspected fracture or dislocation",
            "Back or neck pain that limits daily activities",
            "Joint stiffness in the morning or after rest",
            "Pain or instability during sport or exercise",
          ],
        },
        {
          title: "What to expect at your orthopedic consultation",
          points: [
            "A discussion of your symptoms and medical history",
            "A physical examination of the affected joint or area",
            "Investigations such as X-ray only when needed",
            "A clear explanation of the diagnosis and options",
            "A treatment plan, which may include medicines, physiotherapy or procedures",
            "Guidance on exercise, physiotherapy and recovery after treatment",
          ],
        },
      ]}
      related={[
        { href: "/doctors/dr-nanasaheb-bhosale", label: "Dr. Nanasaheb Bhosale, Orthopaedic Surgeon" },
        { href: "/services/joint-replacement", label: "Joint replacement in Latur" },
        { href: "/services/accident-fracture-treatment", label: "Fracture treatment in Latur" },
        { href: "/health-articles", label: "Bone & joint health articles" },
        { href: "/paediatric-neurology", label: "Paediatric Neurology at Vighnaharta" },
      ]}
    />
  );
}
