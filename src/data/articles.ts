import type { Article, ArticleTopic } from "./types";

/** Article topics: each gets its own section on /health-articles. */
export const ARTICLE_TOPICS: { key: ArticleTopic; label: string; intro: string }[] = [
  { key: "orthopedic-health", label: "Orthopedic health", intro: "Fractures, injuries, back pain and when to see an orthopedic doctor." },
  { key: "joint-health", label: "Joint health", intro: "Arthritis, knee pain and keeping your joints active." },
  { key: "childhood-neurological-conditions", label: "Childhood neurological conditions", intro: "Cerebral palsy, muscle weakness and other neurological conditions in children." },
  { key: "epilepsy", label: "Epilepsy & seizures", intro: "Seizures, epilepsy and EEG, explained for parents." },
  { key: "child-development", label: "Child development", intro: "Milestones, speech and when to seek help." },
  { key: "rehabilitation", label: "Rehabilitation", intro: "Therapy and recovery for children and families." },
];

/**
 * Patient-education articles (Markdown subset: ## heading, - list, *em*, **bold**).
 * Have a hospital doctor review each article and set reviewedBy.
 */
/** Optional coverUrl: path under /public, e.g. "/images/articles/<slug>.webp". */
const list: (Pick<Article, "slug" | "title" | "excerpt" | "departmentSlug" | "content" | "topic"> & { coverUrl?: string | null })[] = [
  {
    slug: "when-to-see-a-doctor-for-knee-pain",
    title: "Knee pain: when should you see an orthopedic doctor?",
    excerpt: "Most knee pain settles with rest, but some signs mean it is time to get checked. Here is a simple guide.",
    departmentSlug: "orthopedic-care",
    topic: "orthopedic-health",
    content:
      "Knee pain is one of the most common reasons people visit an orthopedic doctor. It can come from an injury, overuse, or gradual wear of the joint.\n\n## Signs you should get your knee checked\n\n- Pain that lasts more than two to three weeks\n- Swelling, warmth or redness around the knee\n- The knee locks, gives way or feels unstable\n- You cannot put weight on the leg after an injury\n- Pain that wakes you up at night\n\n## What happens at the consultation\n\nThe doctor will ask how the pain started, examine the knee and may suggest an X-ray or other test. Treatment often begins with simple measures such as medicines, physiotherapy and activity changes.\n\n## Seek urgent care if\n\nThere is a visible deformity, severe swelling after a fall, or fever with a hot, swollen joint.\n\n*This article is for general awareness and is not a substitute for a medical consultation.*",
  },
  {
    slug: "seizures-in-children-what-parents-should-know",
    title: "Seizures in children: what parents should know",
    excerpt: "Watching your child have a seizure is frightening. This guide explains what to do and when to see a paediatric neurologist.",
    departmentSlug: "paediatric-neurology",
    topic: "epilepsy",
    content:
      "A seizure (often called a fit) happens when there is a sudden burst of electrical activity in the brain. It can cause shaking, stiffness, staring spells or loss of awareness.\n\n## During a seizure\n\n- Stay calm and note the time\n- Lay your child on their side on a safe surface\n- Do not put anything in the mouth\n- Do not hold the child down\n- If you can, record a short video for the doctor\n\n## Call 108 or go to emergency if\n\n- The seizure lasts more than 5 minutes\n- Your child has trouble breathing or does not wake up afterwards\n- It is the first seizure, or it happened after a head injury\n\n## Seeing a paediatric neurologist\n\nAfter the child is stable, a paediatric neurologist can help find the cause and plan treatment. Bring any videos, reports and a list of medicines to the visit.\n\n*This article is for general awareness and is not a substitute for a medical consultation.*",
  },
  {
    slug: "arthritis-and-joint-pain-keeping-joints-healthy",
    title: "Arthritis and joint pain: simple ways to keep your joints healthy",
    excerpt: "Joint pain and stiffness are common, especially with age. Learn what arthritis is, everyday habits that help, and when to see an orthopedic doctor.",
    departmentSlug: "orthopedic-care",
    topic: "joint-health",
    content:
      "Arthritis means inflammation or wear of a joint. The most common type, osteoarthritis, often affects the knees, hips and hands and becomes more common with age.\n\n## Common signs\n\n- Pain in the joint during or after activity\n- Stiffness in the morning or after sitting\n- Swelling or a grating feeling in the joint\n- Difficulty with stairs, squatting or sitting cross-legged\n\n## Everyday habits that help\n\n- **Stay active** with gentle exercise such as walking, cycling or swimming\n- **Keep a healthy weight** to reduce the load on your knees and hips\n- **Strengthen the muscles** around the joint with exercises advised by your doctor or physiotherapist\n- **Avoid long periods** of sitting in one position\n\n## When to see an orthopedic doctor\n\nSee a doctor if joint pain lasts more than a few weeks, disturbs your sleep, or makes daily activities difficult. Treatment depends on your symptoms and may include medicines, physiotherapy, injections or, for advanced joint damage, surgery such as joint replacement. Your doctor will explain the options that suit you.\n\n*This article is general information and does not replace a consultation with a doctor.*",
  },
  {
    slug: "eeg-test-for-children-guide-for-parents",
    title: "EEG test for children: a simple guide for parents",
    excerpt: "Your child's doctor has advised an EEG. Here is what the test is, how to prepare and what happens on the day.",
    departmentSlug: "paediatric-neurology",
    topic: "epilepsy",
    content:
      "An EEG (electroencephalogram) records the electrical activity of the brain. It helps doctors understand seizures and epilepsy and plan the right treatment.\n\n## Is it painful?\n\nNo. Small sensors are placed on your child's scalp with a paste. The machine only records signals; it does not pass electricity into the body.\n\n## How to prepare\n\n- Wash your child's hair the night before and do not apply oil\n- Your doctor may ask you to keep your child awake late the night before so they can sleep during the test\n- Bring a favourite toy, blanket and a snack\n- Bring previous reports and the list of current medicines\n- Continue regular medicines unless your doctor advises otherwise\n\n## On the day\n\nThe test usually takes a short time. Your child lies down or sits on your lap while the recording is made. Sometimes the technician asks your child to breathe deeply or look at a flashing light.\n\n## After the test\n\nYour child can go back to normal activities. The doctor will review the recording and explain the results at your follow-up visit. Please call the hospital to check EEG timings before your visit.\n\n*This article is general information and does not replace a consultation with a doctor.*",
  },
  {
    slug: "cerebral-palsy-in-children-guide-for-parents",
    title: "Cerebral palsy in children: what parents should know",
    excerpt: "Cerebral palsy affects movement and posture differently in every child. Learn the early signs and how care and therapy can help your child.",
    departmentSlug: "paediatric-neurology",
    topic: "childhood-neurological-conditions",
    content:
      "Cerebral palsy (CP) is a group of conditions that affect movement, muscle tone and posture. It is caused by differences in the developing brain, before, during or soon after birth.\n\n## Early signs\n\n- Stiff or very floppy muscles\n- Delay in head control, rolling, sitting or walking\n- Using one hand or one side of the body much more than the other\n- Feeding difficulties or unusual posture\n\n## How care helps\n\nCP is a lifelong condition, but care and therapy can help children build skills and independence. Care may include:\n\n- Regular review by a paediatric neurologist\n- Managing tight muscles, seizures or other related problems\n- Physiotherapy, occupational therapy and speech support\n- Guidance for parents on exercises and positioning at home\n\n## Working together\n\nEvery child with CP is different. The doctor and therapy team will set realistic goals with you and review progress over time.\n\n*This article is general information and does not replace a consultation with a doctor.*",
  },
  {
    slug: "delayed-speech-in-children-when-to-seek-help",
    title: "Delayed speech in children: when should parents seek help?",
    excerpt: "Every child talks at their own pace, but some signs mean it is worth getting a check-up. Here is a simple milestone guide.",
    departmentSlug: "paediatric-neurology",
    topic: "child-development",
    content:
      "Children learn to talk at different ages. Still, some signs suggest a child may need extra help, and early assessment means support can start sooner.\n\n## Speak to a doctor if your child\n\n- Is not babbling by about 12 months\n- Has no single words by 16 to 18 months\n- Is not joining two words by about 2 years\n- Loses words or skills they had before\n- Does not respond to their name or to sounds\n- Is very hard for family members to understand by age 3\n\n## What the doctor checks\n\nThe doctor reviews your child's overall development, checks hearing and looks for any medical or neurological cause. Depending on the findings, your child may be referred for a hearing test, speech therapy or further assessment.\n\n## How you can help at home\n\n- Talk to your child often and name everyday things\n- Read picture books together\n- Limit screen time and play face to face\n- Give your child time to respond\n\n*This article is general information and does not replace a consultation with a doctor.*",
  },
  {
    slug: "child-neuro-rehabilitation-what-to-expect",
    title: "Child neuro rehabilitation: what families can expect",
    excerpt: "Rehabilitation helps children with neurological and developmental conditions build movement, communication and everyday skills. Here is how it works.",
    departmentSlug: "rehabilitation",
    topic: "rehabilitation",
    content:
      "Child neuro rehabilitation supports children with conditions such as cerebral palsy, developmental delay and other neurological disorders.\n\n## How it works\n\n- **Assessment:** the team looks at how your child moves, plays, communicates and manages daily activities\n- **Goals:** goals are set with you, such as sitting, walking, hand use or communication\n- **Therapy sessions:** regular sessions work towards these goals\n- **Home programme:** you are shown activities to continue at home every day\n- **Review:** progress is reviewed with the paediatric neurologist\n\n## Why parents matter\n\nChildren spend most of their time at home. Simple daily practice guided by the therapy team can make a real difference over time.\n\n## Realistic expectations\n\nEvery child progresses at their own pace. The team will explain realistic goals for your child and adjust the plan as your child grows.\n\n*This article is general information and does not replace a consultation with a doctor.*",
  },
];

export const articles: Article[] = list.map((a, i) => ({
  ...a,
  id: i + 1,
  coverUrl: a.coverUrl ?? null,
  author: "Vighnaharta Ortho & Neurocare",
  reviewedBy: null,
  metaTitle: null,
  metaDescription: null,
  publishedAt: "2026-12-07",
  updatedAt: "2026-12-07",
}));
