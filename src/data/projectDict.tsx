import { ProjectData } from '../types'

export const projectsData: ProjectData[] = [
  {
    id: 'occluded-retrieval',
    title: 'Occluded-Retrieval',
    description:
      "A Multimodal AI Lab study of hotel image search (Hotels-50K) when part of the query photo is hidden: how much lost accuracy can inpainting the hole, steering the encoder, or training both recover? I directed the study with Claude Code, which wrote the code and ran the experiments, while I set the design and approved the protocol (held-out checkpoint selection, a hotel-disjoint dev split, paired-bootstrap confidence intervals). I also pushed for a test on unseen occlusion shapes, and every trained model's gain shrank on it. The honest result so far: the best trained encoder only ties FLUX inpainting at high occlusion.",
    tags: [
      'Image Retrieval',
      'Evaluation Design',
      'Paired Bootstrap',
      'DINOv3',
      'FLUX.1 Fill',
    ],
    githubURL: 'https://github.com/SLUVisLab/Occluded-Retrieval',
    imageURL: 'img/occluded-retrieval.webp',
    date: 'Winter 2026',
  },
  {
    id: 'zero-shot-hotel-tagging',
    title: 'Zero-Shot Hotel Image Tagging',
    description:
      "Multimodal AI Lab research for TraffickCam's hotel-image ingestion pipeline. I built a zero-shot evaluation harness and benchmarked CLIP and SigLIP on about 7K images, with imbalance-aware sampling, per-tag Wilson intervals, and separate macro and deployment-weighted accuracy. My best catch was in my own cost tool: throughput was bound by single-threaded CPU preprocessing, which squeezed a ~61x GPU speed gap (3,500 vs 58 img/s) down to a reported 1.9x. The model choice is still being evaluated.",
    tags: [
      'CLIP',
      'SigLIP',
      'Model Evaluation',
      'Prompt Ensembles',
      'Profiling',
    ],
    imageURL: 'img/hotel-tagging.webp',
    date: 'Fall 2026',
  },
  {
    id: 'scientist-one-mini',
    title: 'ScientistOne Mini',
    description:
      'A local replica of the ScientistOne autonomous-research pipeline (arXiv:2605.26340) running entirely on Ollama-served Gemma 4 models. It chains literature retrieval, sandboxed solution search, multi-stage paper writing, and claim verification, all linked by an append-only evidence chain. The verifier is a hard gate: in a live run it caught a figure the writer had made up and blocked the paper.',
    tags: [
      'LLM Agents',
      'Ollama',
      'Claim Verification',
      'Evidence Chains',
      'pytest',
    ],
    githubURL: 'https://github.com/jmacd867/ScientistOne',
    imageURL: 'img/scientistone.webp',
    date: 'Summer 2026',
  },
  {
    id: 'ml-recipes',
    title: 'ML Recipes',
    description:
      'An interactive ML learning platform (Next.js, Supabase, Vercel) with accounts, per-user progress tracking, and a roadmap-driven curriculum, plus JAX notebooks that build policy gradients up from scratch. Still early: three web lessons and three notebooks so far, drafted with AI help and reviewed and edited by me.',
    tags: [
      'JAX',
      'Reinforcement Learning',
      'Next.js',
      'Supabase',
      'Technical Writing',
    ],
    githubURL: 'https://github.com/jmacd867/MLRecipes',
    imageURL: 'img/mlrecipes.webp',
    date: 'Summer 2026',
  },
  {
    id: 'declare-life',
    title: 'declareLife',
    description:
      '"Infrastructure-as-code for your life," built in 36 hours by a 3-person team at WashU DevFest (Google Build with AI). You declare the schedule you want, and a Gemini agent watches your calendar for drift and proposes fixes through a terraform-style plan/apply flow. I owned the backend agent system, built so the agent only proposes plans and nothing runs until you approve it.',
    tags: ['Gemini Tool Calling', 'FastAPI', 'Firebase', 'Google OAuth', 'PWA'],
    githubURL: 'https://github.com/jmacd867/declareLife',
    imageURL: 'img/declarelife.webp',
    date: 'Spring 2026',
    hasAward: true,
    awardTitle: 'WashU DevFest 2026 Finalist',
  },
  {
    id: 'ml-tracker',
    title: 'mlTracker',
    description:
      "pyTracker, my early Gmail-plus-local-LLM script for tracking job applications, grew into mlTracker, which I build solo: a React Native app, Flask and FastAPI services, and a Supabase schema with per-user row-level security. Fine-tuned DistilBERT models classify application emails, and my corrections feed back in as training data. My favorite lesson: those corrections showed the classifier's worst mistakes were confident ones, so I dropped a planned confidence threshold and retrained on the corrections instead.",
    tags: [
      'DistilBERT',
      'Human-in-the-Loop',
      'React Native',
      'FastAPI',
      'Supabase',
    ],
    imageURL: 'img/mltracker.webp',
    date: 'Spring 2026 - Present',
  },
  {
    id: 'vigilane',
    title: 'Vigilane',
    description:
      'An AI road-hazard detector built by a 4-person team at HackSLU. As ML lead, I fine-tuned YOLOv8m into a 6-class road-damage detector (potholes, three crack types, patches, rutting), wrote the live detection pipeline with multi-frame confidence smoothing, and exported INT8 TFLite models so detection runs on-device in our React Native app.',
    tags: [
      'YOLOv8',
      'Computer Vision',
      'TFLite',
      'Quantization',
      'React Native',
    ],
    githubURL: 'https://github.com/jmacd867/Vigilane',
    imageURL: 'img/vigilane.webp',
    date: 'Spring 2026',
  },
  {
    id: 'puricare',
    title: 'PuriCare',
    description:
      'A smart air purifier app built at Hanyang University in an industry collaboration with LG, which our 4-person team presented to LG leadership. I owned the ML pipeline and most of the backend: a two-stage real-time audio pipeline (a small 1D-CNN gating a CNN-LSTM on MFCC features) that reached 0.92 F1 on cough detection, and an Express backend for device control, sensor history, and push notifications, developed against a hardware simulator.',
    tags: [
      'TensorFlow',
      'Audio ML',
      'Real-Time Inference',
      'Express',
      'Next.js',
    ],
    githubURL: 'https://github.com/jmacd867/CSE4006-PuriCare-Air-Purifier',
    imageURL: 'img/PureCare.webp',
    date: 'Fall 2025',
  },
  {
    id: 'fl-studio-rp',
    title: 'FL Studio Rich Presence',
    description:
      "A C++ Windows tray app that shows what you're doing in FL Studio (composing, recording, BPM, active plugin) as your Discord status. FL Studio only exposes its state through its MIDI scripting engine, so a Python script inside FL Studio sends that state over a virtual MIDI port to the C++ app, which updates Discord. I shipped it with a Windows installer and documented fixes for the issues users ran into.",
    tags: ['Windows API', 'C++', 'Inter-Process Communication', 'Installers'],
    githubURL: 'https://github.com/jmacd867/FL-Studio-RP',
    imageURL: 'img/FLRP.webp',
    date: 'Summer 2025',
  },
  {
    id: 'flavor-ai',
    title: 'FlavorAI',
    description:
      'A restaurant recommender built by a 4-person team at WashU DevFest. It reads your Google Takeout location history to learn which restaurants and cuisines you actually visit, then uses Gemini and Google Maps to suggest new places. I wrote the pipeline that turns raw location history into a per-user cuisine profile using the Google Places API.',
    tags: ['Python', 'Google Places API', 'Location Data', 'Data Pipelines'],
    githubURL: 'https://github.com/jmacd867/Flavor-AI',
    imageURL: 'img/flavorAI.webp',
    date: 'Spring 2025',
    hasAward: true,
    awardTitle: 'WashU Google DevFest Hackathon Finalist',
    awardURL:
      'https://gdg.community.dev/events/details/google-gdg-on-campus-washington-university-in-st-louis-st-louis-united-states-presents-devfest-washu-2025/',
  },
]

// Helper functions similar to classDict.jsx
export const getProjectById = (id: string): ProjectData | undefined => {
  return projectsData.find((project) => project.id === id)
}

export const getProjectsByTag = (tag: string): ProjectData[] => {
  return projectsData.filter((project) => project.tags.includes(tag))
}

export const getFeaturedProjects = (): ProjectData[] => {
  return projectsData.filter((project) => project.hasAward)
}

export const getAllTags = (): string[] => {
  const allTags = projectsData.flatMap((project) => project.tags)
  return [...new Set(allTags)]
}

export const getProjectsByDate = (date: string): ProjectData[] => {
  return projectsData.filter((project) => project.date === date)
}

// Helper to determine alignment based on index (left, right, left, right...)
export const getProjectAlignment = (index: number): 'left' | 'right' => {
  return index % 2 === 0 ? 'left' : 'right'
}
