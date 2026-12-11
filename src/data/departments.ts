import type { Department } from "./types";

export const departments: Department[] = [
  {
    id: 1,
    slug: "orthopedic-care",
    name: "Orthopedic & Joint Care",
    shortName: "Orthopedic Care",
    brandName: "Vighnaharta Ortho & Neurocare – Orthopedic & Joint Care",
    tagline: "Care for bones, joints, muscles and movement.",
    intro:
      "Orthopedic & Joint Care at Vighnaharta Ortho & Neurocare, Latur, led by orthopaedic surgeon Dr. Nanasaheb Bhosale, treats accident and fracture injuries, arthritis, spine disorders and sports injuries, with arthroscopic knee surgery and joint replacement.",
    description:
      "Orthopedic care focuses on the bones, joints, ligaments, tendons and muscles that let you move. At Vighnaharta Ortho & Neurocare, patients are evaluated by Dr. Nanasaheb Bhosale (MBBS, MS Orthopaedics, Fellowship in Sports Medicine & Joint Replacement, Mumbai), who explains the diagnosis in simple language and discusses the treatment options, which may include medicines, physiotherapy, procedures or surgery where appropriate.",
    sortOrder: 1,
  },
  {
    id: 2,
    slug: "paediatric-neurology",
    name: "Paediatric Neurology & Epilepsy",
    shortName: "Paediatric Neurology",
    brandName: "Vighnaharta Ortho & Neurocare – Paediatric Neurology Department",
    tagline: "Gentle, expert care for your child's brain, nerves and development.",
    intro:
      "Paediatric Neurology & Epilepsy at Vighnaharta Ortho & Neurocare, Latur, led by paediatric neurologist Dr. Pranita N. Bhosale, cares for children with epilepsy and seizures, cerebral palsy, developmental delay, autism, hyperactivity and other neurological conditions, with EEG and child neuro rehabilitation.",
    description:
      "A paediatric neurologist is a doctor who looks after children's brain, nerve and muscle health. Parents often come to us with questions about fits or seizures, delayed milestones or speech, weakness, or changes in attention and behaviour. Dr. Pranita N. Bhosale (MBBS, MD Paediatrics, Fellowship in Paediatric Neurology & Epilepsy) listens carefully, examines your child gently, explains what she finds in simple language and plans the next steps with you.",
    sortOrder: 2,
  },
  {
    id: 3,
    slug: "rehabilitation",
    name: "Child Neuro Rehabilitation",
    shortName: "Rehabilitation",
    brandName: "Vighnaharta Ortho & Neurocare – Rehabilitation",
    tagline: "Helping children move, communicate and grow.",
    intro:
      "Child Neuro Rehabilitation at Vighnaharta Ortho & Neurocare, Latur supports children with neurological and developmental conditions, such as cerebral palsy and developmental delay, working closely with our paediatric neurologist.",
    description:
      "Rehabilitation helps children build movement, balance, hand skills, communication and independence in daily activities. Goals are set around each child's needs and reviewed with the paediatric neurologist, and parents are guided on how to continue support at home. Other rehabilitation services, such as physiotherapy after orthopedic treatment, are being confirmed with the hospital.",
    sortOrder: 3,
  },
];
