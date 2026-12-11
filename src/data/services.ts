import type { Service } from "./types";

type S = Pick<Service, "departmentSlug" | "icon" | "name" | "slug" | "summary" | "about" | "whenToSee"> & {
  /** Source of the listing. "brochure" = listed in the hospital's official prescription/brochure. */
  source: "brochure" | "to-confirm";
};

/**
 * Services and conditions by department.
 * - source "brochure": listed in Vighnaharta Ortho & Neurocare's official brochure → shown as confirmed.
 * - source "to-confirm": NOT in the brochure → shown with an "Availability to be confirmed" badge.
 * Set published: false (HIDDEN) for anything the hospital does not offer.
 * Wording describes evaluation and care; it never promises a cure or a specific outcome.
 */
const list: S[] = [
  // ── Orthopedic & Joint Care (brochure) ─────────────────────────────────────
  {
    departmentSlug: "orthopedic-care", source: "brochure", icon: "Bone", slug: "accident-fracture-treatment",
    name: "Accident & Fracture Treatment",
    summary: "Assessment and treatment of fractures, dislocations and injuries after road accidents, falls and other trauma.",
    about: "After an accident or fall, a broken bone or joint injury needs prompt and careful assessment. The orthopedic surgeon examines the injury, arranges investigations such as X-rays when needed and explains the treatment options, which may include a plaster or splint, a procedure to set the bone, or surgery to fix it. Follow-up visits check that the bone is healing and guide your return to normal activity.",
    whenToSee: ["Severe pain, swelling or deformity after a fall or accident", "Unable to move a limb or bear weight", "A wound over a suspected broken bone (seek emergency care immediately)", "Pain that does not settle after a minor injury"],
  },
  {
    departmentSlug: "orthopedic-care", source: "brochure", icon: "HeartPulse", slug: "arthritis-treatment",
    name: "Arthritis Treatment",
    summary: "Evaluation and management of joint pain, stiffness and swelling caused by arthritis, including knee osteoarthritis.",
    about: "Arthritis causes pain, stiffness and swelling in one or more joints and is a common reason for knee, hip and hand pain, especially with age. Treatment is planned around your symptoms and the stage of the condition, and may include medicines, exercise and physiotherapy, weight management, joint injections or, for advanced joint damage, surgery. The aim is to reduce pain and help you stay active.",
    whenToSee: ["Joint pain or stiffness lasting more than a few weeks", "Morning stiffness or swelling in the joints", "Difficulty climbing stairs, walking or sitting cross-legged", "Joint pain that disturbs sleep"],
  },
  {
    departmentSlug: "orthopedic-care", source: "brochure", icon: "PersonStanding", slug: "spine-disorders",
    name: "Spine Disorders",
    summary: "Assessment and care for back and neck pain, disc problems and other conditions of the spine.",
    about: "Back and neck pain can come from muscle strain, disc problems, nerve compression, wear of the spine or injury. The orthopedic surgeon examines your spine and nerves, orders tests such as X-ray or MRI only when they will help, and recommends treatment that may include medicines, physiotherapy, posture and activity advice or, in selected cases, surgery.",
    whenToSee: ["Back or neck pain lasting more than a few weeks", "Pain spreading into the arm or leg", "Numbness, tingling or weakness in the limbs", "Back pain after a fall or injury"],
  },
  {
    departmentSlug: "orthopedic-care", source: "brochure", icon: "ScanSearch", slug: "arthroscopic-knee-surgery",
    name: "Arthroscopic Knee Surgery",
    summary: "Keyhole surgery to diagnose and treat knee problems such as ligament and meniscus injuries.",
    about: "Arthroscopy is keyhole surgery in which a small camera and fine instruments are passed into the knee through small cuts. It can be used to look inside the joint and treat problems such as torn ligaments or a torn meniscus. Not every knee problem needs surgery; the surgeon will explain whether arthroscopy is suitable for you after examination and investigations.",
    whenToSee: ["Knee pain or swelling after a twisting injury", "The knee locking, catching or giving way", "Instability during walking or sport", "Knee pain that has not improved with other treatment"],
  },
  {
    departmentSlug: "orthopedic-care", source: "brochure", icon: "Dumbbell", slug: "sports-medicine",
    name: "Sports Medicine",
    summary: "Diagnosis and treatment of sports and activity-related injuries to muscles, ligaments, tendons and joints.",
    about: "Sports medicine looks after injuries from sport, exercise and active work, such as sprains, ligament tears, tendon problems and overuse injuries. Care focuses on an accurate diagnosis, a treatment plan that suits your activity level and a guided, gradual return to sport, with physiotherapy where appropriate.",
    whenToSee: ["Pain or swelling after a sports injury", "A joint that feels unstable or gives way", "Pain that returns every time you play or train", "Reduced movement or strength after an injury"],
  },
  {
    departmentSlug: "orthopedic-care", source: "brochure", icon: "Activity", slug: "joint-replacement",
    name: "Joint Replacement",
    summary: "Replacement of a badly damaged joint, such as the knee or hip, when other treatments no longer help.",
    about: "Joint replacement surgery replaces a worn or damaged joint surface with an artificial joint. It is usually considered for advanced arthritis when pain and stiffness seriously limit daily life despite medicines, physiotherapy and other treatment. The surgeon will discuss whether you are a suitable candidate, the benefits and risks, and the recovery and rehabilitation involved.",
    whenToSee: ["Severe, long-standing knee or hip pain", "Pain at rest or at night", "Difficulty walking even short distances", "Joint pain that no longer responds to other treatment"],
  },

  // ── Paediatric Neurology & Epilepsy (brochure) ─────────────────────────────
  {
    departmentSlug: "paediatric-neurology", source: "brochure", icon: "Zap", slug: "epilepsy-seizures",
    name: "Epilepsy and Seizures",
    summary: "Evaluation and long-term care for children who have fits, seizures or epilepsy.",
    about: "A seizure (fit) is a sudden burst of electrical activity in the brain that can cause shaking, stiffness, staring spells or loss of awareness. When seizures happen more than once, the condition may be epilepsy. The paediatric neurologist takes a detailed history, may arrange an EEG or brain scan, and plans treatment with you. Many children with epilepsy have their seizures well controlled with the right medicine and regular follow-up.",
    whenToSee: ["Your child has had a fit or seizure", "Brief staring spells or unexplained jerks", "Seizures with fever that keep coming back", "Your child is on seizure medicine and needs review"],
  },
  {
    departmentSlug: "paediatric-neurology", source: "brochure", icon: "Accessibility", slug: "cerebral-palsy",
    name: "Cerebral Palsy",
    summary: "Coordinated medical care and therapy for children with cerebral palsy and movement difficulties.",
    about: "Cerebral palsy is a group of conditions that affect movement, muscle tone and posture, caused by differences in the developing brain. Each child is affected differently. Care involves regular medical review, managing tight muscles, seizures or other related problems, and therapy to help your child build movement, communication and everyday skills.",
    whenToSee: ["Stiff or floppy muscles in a baby or young child", "Delay in head control, sitting or walking", "Unusual posture or using one side of the body more", "Your child has cerebral palsy and needs ongoing care"],
  },
  {
    departmentSlug: "paediatric-neurology", source: "brochure", icon: "Baby", slug: "developmental-delay",
    name: "Developmental Delay",
    summary: "Assessment for children who are late in sitting, walking, talking or other milestones.",
    about: "Children develop at their own pace, but some need extra help to reach milestones in movement, speech, learning or social skills. A paediatric neurologist assesses your child's development, looks for underlying causes where needed and suggests a plan that may include therapy and follow-up. Early assessment means support can start sooner.",
    whenToSee: ["Not sitting, standing or walking at the expected age", "Losing skills your child had before", "Concerns about learning, play or understanding", "Your paediatrician has noticed a delay"],
  },
  {
    departmentSlug: "paediatric-neurology", source: "brochure", icon: "Gauge", slug: "hyperactivity",
    name: "Hyperactivity",
    summary: "Evaluation and guidance for children with hyperactivity, poor attention or impulsive behaviour, including ADHD.",
    about: "Some children find it much harder than others to sit still, pay attention or control impulses, and this can affect learning, friendships and family life. Attention-deficit/hyperactivity disorder (ADHD) is one possible cause. The doctor talks with you, reviews school feedback and assesses your child, then guides you on behavioural strategies, school support and, where appropriate, medicine.",
    whenToSee: ["Constant restlessness or difficulty staying seated", "Poor attention affecting school work", "Impulsive or risky behaviour", "Teachers have raised concerns about behaviour or focus"],
  },
  {
    departmentSlug: "paediatric-neurology", source: "brochure", icon: "Puzzle", slug: "autism-spectrum-disorder",
    name: "Autism Spectrum Disorder",
    summary: "Assessment and guidance for children with differences in communication, social interaction and behaviour.",
    about: "Autism spectrum disorder (ASD) affects how a child communicates, interacts with others and experiences the world. Signs often appear in early childhood. The paediatric neurologist assesses your child, looks for related medical concerns such as seizures or sleep problems, and guides you towards therapies and support that suit your child's needs.",
    whenToSee: ["Limited eye contact or response to name", "Delayed speech or loss of words", "Repetitive movements or strong need for routine", "Difficulty playing or interacting with other children"],
  },
  {
    departmentSlug: "paediatric-neurology", source: "brochure", icon: "Dna", slug: "genetic-disorders",
    name: "Genetic Disorders",
    summary: "Neurological evaluation and ongoing care for children with genetic conditions affecting the brain, nerves or muscles.",
    about: "Some neurological and developmental conditions in children have a genetic cause. The paediatric neurologist evaluates your child, advises on genetic testing when it may help, explains results in simple language and coordinates long-term care and therapy for your child's needs.",
    whenToSee: ["Developmental delay with unusual physical features", "A family history of a neurological or genetic condition", "Seizures or weakness without a clear cause", "A genetic diagnosis that needs neurological follow-up"],
  },
  {
    departmentSlug: "paediatric-neurology", source: "brochure", icon: "BicepsFlexed", slug: "muscular-dystrophy",
    name: "Muscular Dystrophy",
    summary: "Diagnosis support and long-term care for children with muscular dystrophy and other muscle weakness conditions.",
    about: "Muscular dystrophies are inherited conditions that cause progressive muscle weakness. Early signs can include frequent falls, difficulty running or climbing stairs and trouble getting up from the floor. Care focuses on accurate diagnosis, regular monitoring, therapy to maintain mobility and function, and support for the whole family.",
    whenToSee: ["Frequent falls or a waddling walk", "Difficulty climbing stairs or getting up from the floor", "Enlarged calf muscles", "Muscle weakness that seems to be getting worse"],
  },
  {
    departmentSlug: "paediatric-neurology", source: "brochure", icon: "Speech", slug: "delayed-speech",
    name: "Delayed Speech",
    summary: "Assessment for children who are late to talk or have difficulty with speech and language.",
    about: "Speech and language develop at different rates, but a noticeable delay can sometimes point to hearing problems, developmental differences or neurological conditions. The doctor reviews your child's development, checks for underlying causes, and guides you on hearing tests, speech therapy and other support where needed.",
    whenToSee: ["No babbling by 12 months or no words by 16–18 months", "Not joining two words by about 2 years", "Loss of words or speech your child used before", "Speech that is very hard for family to understand"],
  },
  {
    departmentSlug: "paediatric-neurology", source: "brochure", icon: "Waves", slug: "eeg",
    name: "EEG (Electroencephalography)",
    summary: "A painless test that records the brain's electrical activity to help evaluate seizures and epilepsy.",
    about: "An EEG records the brain's electrical activity using small sensors placed on the scalp. It is painless and does not pass electricity into the body. It helps the doctor understand seizures and plan treatment. You may be asked to bring your child sleepy or after a short sleep, with clean, oil-free hair. Please call the hospital to check timings and preparation before your visit.",
    whenToSee: ["Your doctor has advised an EEG", "Your child has had seizures or suspected seizures", "Follow-up of epilepsy treatment", "Unexplained episodes of staring or unresponsiveness"],
  },

  // ── Rehabilitation ─────────────────────────────────────────────────────────
  {
    departmentSlug: "rehabilitation", source: "brochure", icon: "Brain", slug: "child-neuro-rehabilitation",
    name: "Child Neuro Rehabilitation",
    summary: "Therapy-based support that helps children with neurological and developmental conditions build movement, communication and everyday skills.",
    about: "Child neuro rehabilitation supports children with conditions such as cerebral palsy, developmental delay and other neurological disorders. Goals are set around each child's needs, such as sitting, walking, hand use, communication or daily activities, and progress is reviewed with the paediatric neurologist. Parents are guided on exercises and activities to continue at home.",
    whenToSee: ["Your child has a neurological or developmental condition", "Delays in movement, balance or hand skills", "Your doctor has advised therapy", "You want guidance on helping your child at home"],
  },
  {
    departmentSlug: "rehabilitation", source: "to-confirm", icon: "Dumbbell", slug: "physiotherapy",
    name: "Physiotherapy",
    summary: "Exercise-based therapy to restore strength, mobility and confidence after injury, surgery or illness.",
    about: "Physiotherapy uses guided exercise, movement training and other techniques to help you recover strength and mobility. The availability and scope of physiotherapy services at the hospital are being confirmed; please call to check before your visit.",
    whenToSee: ["Recovery after a fracture or surgery", "Stiffness or weakness after an injury", "Your doctor has advised physiotherapy"],
  },
  {
    departmentSlug: "rehabilitation", source: "to-confirm", icon: "Bone", slug: "orthopedic-rehabilitation",
    name: "Orthopedic Rehabilitation",
    summary: "Recovery support after fractures, sports injuries and orthopedic surgery such as joint replacement.",
    about: "Orthopedic rehabilitation helps you regain movement, strength and independence after fractures, injuries or surgery. The availability of orthopedic rehabilitation at the hospital is being confirmed; please call to check before your visit.",
    whenToSee: ["After joint replacement or arthroscopy", "After a fracture has been treated", "Returning to sport after an injury"],
  },
  {
    departmentSlug: "rehabilitation", source: "to-confirm", icon: "Hand", slug: "occupational-speech-therapy",
    name: "Occupational & Speech Therapy",
    summary: "Support for daily-living skills, hand function, communication and feeding.",
    about: "Occupational therapy helps children build hand skills and independence in daily activities, while speech therapy supports communication and feeding. The availability of these therapies at the hospital is being confirmed; please call to check before your visit.",
    whenToSee: ["Difficulty with hand use, writing or self-care", "Delayed speech or unclear speech", "Feeding or swallowing difficulties"],
  },
];

const HIDDEN = new Set<string>([/* slugs of services NOT offered */]);

export const services: Service[] = list.map(({ source, ...s }, i) => ({
  ...s,
  id: i + 1,
  verified: source === "brochure",
  published: !HIDDEN.has(s.slug),
}));
