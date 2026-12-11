import { DepartmentPage } from "@/components/site/DepartmentPage";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return pageMetadata("/paediatric-neurology");
}

export default function PaediatricNeurologyPage() {
  return (
    <DepartmentPage
      slug="paediatric-neurology"
      accent="purple"
      appointmentDept="Paediatric Neurology"
      blocks={[
        {
          title: "When should parents consult a child neurologist?",
          intro: "Trust your instincts. It is worth speaking to a paediatric neurologist if your child:",
          points: [
            "Has had a fit, seizure, or unexplained staring or jerking episodes",
            "Is late in sitting, walking, talking or other milestones",
            "Shows weakness, unsteadiness or loss of skills they had before",
            "Is late to talk, or has concerns with attention, behaviour or social interaction",
            "Has been referred by a paediatrician for a neurological opinion",
          ],
        },
        {
          title: "Childhood neurological conditions we care for",
          intro: "Dr. Pranita N. Bhosale (MBBS, MD Paediatrics, Fellowship in Paediatric Neurology & Epilepsy) cares for children with:",
          points: [
            "Epilepsy and seizures",
            "Cerebral palsy",
            "Developmental delay",
            "Hyperactivity (including ADHD)",
            "Autism spectrum disorder",
            "Genetic disorders affecting the brain, nerves or muscles",
            "Muscular dystrophy",
            "Delayed speech",
          ],
        },
        {
          title: "EEG for children",
          intro: "EEG (electroencephalography) is a painless test that records the brain's electrical activity. It helps the doctor understand seizures and plan treatment.",
          points: [
            "Small sensors are placed on the scalp; no electricity is passed into the body",
            "Wash your child's hair the night before and avoid oil",
            "Your child may be asked to come sleepy so they can rest during the test",
            "Please call the hospital to check EEG timings and preparation",
          ],
        },
        {
          title: "Developmental assessment",
          intro: "A developmental assessment looks at how your child moves, plays, communicates and learns compared with what is expected for their age.",
          points: [
            "Review of milestones from birth",
            "Assessment of movement, speech, social and learning skills",
            "Identifying areas where your child needs support",
            "A clear, written plan for therapy and follow-up",
          ],
        },
        {
          title: "Child neuro rehabilitation",
          intro: "Child neuro rehabilitation helps children with neurological and developmental conditions build movement, communication and everyday skills, with goals reviewed by the paediatric neurologist.",
          points: [
            "Goals set around your child's needs, such as sitting, walking, hand use or communication",
            "Regular therapy sessions with progress reviews",
            "Home programmes so parents can help every day",
            "Specific therapies offered (physiotherapy, occupational and speech therapy) to be confirmed with the hospital",
          ],
        },
        {
          title: "What happens at your child's first visit",
          intro: "We keep visits calm and child-friendly, and we explain everything in simple words.",
          points: [
            "We listen to your concerns and your child's story from birth",
            "A gentle, play-based examination of your child",
            "Tests such as EEG or scans only when they will help",
            "A clear explanation of what we found and what it means",
            "A treatment and therapy plan made together with you",
            "Guidance on follow-up, school and home support",
          ],
        },
        {
          title: "Tips to prepare for the appointment",
          points: [
            "Bring previous prescriptions, discharge summaries and reports",
            "Record a short phone video of any episodes if it is safe to do so",
            "Bring the vaccination card and growth records",
            "Note your child's milestones and your main questions",
          ],
        },
      ]}
      related={[
        { href: "/doctors/dr-pranita-bhosale", label: "Dr. Pranita N. Bhosale, Paediatric Neurologist" },
        { href: "/services/epilepsy-seizures", label: "Epilepsy & seizure care in Latur" },
        { href: "/services/eeg", label: "EEG for children" },
        { href: "/rehabilitation", label: "Child neuro rehabilitation" },
        { href: "/health-articles", label: "Articles for parents" },
        { href: "/orthopedic-care", label: "Orthopedic & Joint Care at Vighnaharta" },
      ]}
    />
  );
}
