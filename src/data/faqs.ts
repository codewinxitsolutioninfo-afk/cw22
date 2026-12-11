import type { Faq } from "./types";

/**
 * Answer-focused FAQs (also used for FAQPage structured data and AI answer engines).
 * Keep answers short, factual and based only on verified hospital information.
 * Placeholders in [brackets] are hidden from structured data until answered.
 */
const list: Omit<Faq, "id">[] = [
  // General
  { category: "general", question: "Where is Vighnaharta Ortho & Neurocare located?", answer: "Vighnaharta Ortho & Neurocare is near Ashok Hotel, opposite Rama Cinema, Sawe Wadi, Latur 413531, Maharashtra, India." },
  { category: "general", question: "What is the phone number of Vighnaharta Ortho & Neurocare, Latur?", answer: "You can call Vighnaharta Ortho & Neurocare on 9284710724 or 9503370013, or the clinic landline 02382 350443." },
  { category: "general", question: "Which departments does Vighnaharta Ortho & Neurocare have?", answer: "Vighnaharta Ortho & Neurocare, Latur has two specialty departments: Orthopedic & Joint Care, and Paediatric Neurology & Epilepsy with Child Neuro Rehabilitation. Both are part of the same hospital, with one front desk and one appointment process." },
  { category: "general", question: "Who are the doctors at Vighnaharta Ortho & Neurocare?", answer: "Dr. Nanasaheb Bhosale (MBBS, MS Orthopaedics, Fellowship in Sports Medicine & Joint Replacement, Mumbai) leads Orthopedic & Joint Care. Dr. Pranita N. Bhosale (MBBS, MD Paediatrics, Fellowship in Paediatric Neurology & Epilepsy) leads Paediatric Neurology." },
  { category: "general", question: "What should I do in an emergency?", answer: "In an emergency, call 108 or go to the nearest emergency department immediately. Do not use the online form for emergencies." },

  // Orthopedic
  { category: "orthopedic-care", question: "Who is the orthopedic surgeon at Vighnaharta Ortho & Neurocare, Latur?", answer: "Dr. Nanasaheb Bhosale is the orthopaedic surgeon at Vighnaharta Ortho & Neurocare, Latur. He holds an MBBS and MS Orthopaedics, with a Fellowship in Sports Medicine & Joint Replacement from Mumbai." },
  { category: "orthopedic-care", question: "What orthopedic treatments are available at Vighnaharta Ortho & Neurocare?", answer: "The Orthopedic & Joint Care department offers accident and fracture treatment, arthritis treatment, care for spine disorders, arthroscopic knee surgery, sports medicine and joint replacement." },
  { category: "orthopedic-care", question: "Is joint replacement surgery available in Latur at Vighnaharta Ortho & Neurocare?", answer: "Yes. Joint replacement is one of the orthopedic services at Vighnaharta Ortho & Neurocare. Whether it is right for you is decided only after the surgeon examines you and reviews your reports." },
  { category: "orthopedic-care", question: "When should I see an orthopedic doctor?", answer: "See an orthopedic doctor for joint or back pain lasting more than a few weeks, pain or swelling after an injury, difficulty walking or bearing weight, joint stiffness that limits daily activity, or a suspected fracture." },
  { category: "orthopedic-care", question: "Does every knee problem need surgery?", answer: "No. Many knee problems improve with medicines, physiotherapy, weight management and activity changes. The doctor will advise whether any procedure is needed after examining you." },

  // Paediatric neurology
  { category: "paediatric-neurology", question: "Who is the paediatric neurologist at Vighnaharta Ortho & Neurocare, Latur?", answer: "Dr. Pranita N. Bhosale is the paediatric neurologist at Vighnaharta Ortho & Neurocare, Latur. She holds an MBBS and MD Paediatrics, with a Fellowship in Paediatric Neurology & Epilepsy." },
  { category: "paediatric-neurology", question: "Which childhood conditions does the paediatric neurology department treat?", answer: "The department cares for children with epilepsy and seizures, cerebral palsy, developmental delay, hyperactivity, autism spectrum disorder, genetic disorders, muscular dystrophy and delayed speech." },
  { category: "paediatric-neurology", question: "Is EEG available for children at Vighnaharta Ortho & Neurocare?", answer: "Yes. EEG (electroencephalography) is available in the Paediatric Neurology department to help evaluate seizures and epilepsy. Please call the hospital to check timings and how to prepare your child." },
  { category: "paediatric-neurology", question: "When should my child see a paediatric neurologist?", answer: "Consult a paediatric neurologist if your child has had a fit or seizure, is late in sitting, walking or talking, loses skills they had before, has unusual weakness, or has attention or behaviour concerns that worry you. Your paediatrician can also refer you." },
  { category: "paediatric-neurology", question: "What should I bring to my child's first neurology visit?", answer: "Bring previous prescriptions, discharge summaries, EEG or MRI reports, the vaccination card and, if possible, a phone video of any episodes. A short note of milestones and concerns is very helpful." },

  // Rehabilitation
  { category: "rehabilitation", question: "What is child neuro rehabilitation?", answer: "Child neuro rehabilitation is therapy-based support that helps children with neurological and developmental conditions, such as cerebral palsy or developmental delay, build movement, communication and everyday skills." },
  { category: "rehabilitation", question: "Can children with developmental delay improve with therapy?", answer: "Many children make meaningful progress with early assessment and the right therapy plan. Every child is different, so the doctor will explain realistic goals for your child." },
  { category: "rehabilitation", question: "Do I need a doctor's referral for rehabilitation?", answer: "[Hospital to confirm referral policy for rehabilitation services.]" },

  // Appointments
  { category: "appointments", question: "How do I book an appointment at Vighnaharta Ortho & Neurocare?", answer: "Call 9284710724 or 9503370013, or fill in the appointment enquiry form on this website and choose Orthopedic & Joint Care, Paediatric Neurology or Rehabilitation. Our team will contact you to confirm a date and time." },
  { category: "appointments", question: "Is my online enquiry a confirmed appointment?", answer: "No. An online enquiry is not a confirmed appointment. Your appointment is confirmed only after our team contacts you and agrees a date and time with you." },
  { category: "appointments", question: "Which department should I choose when I book?", answer: "Choose Orthopedic & Joint Care for bone, joint, spine or injury problems, Paediatric Neurology for a child's seizures, development or other neurological concerns, and Rehabilitation for therapy support. If you are not sure, call the hospital and our team will guide you." },
  { category: "appointments", question: "What are the OPD timings?", answer: "Please call 9284710724 or 9503370013 for current consultation timings for each department." },
];

export const faqs: Faq[] = list.map((f, i) => ({ ...f, id: i + 1 }));
