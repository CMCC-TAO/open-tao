import type {
  ApplicationSection,
  ArchitectureFeature,
  Media,
  ModelVersion,
  Paper,
  Resource,
  Room,
  Task,
  TrainingData,
} from '../types';
import { team } from '../common';

type SkillFolder = 'kitchen' | 'dining-room' | 'living-room' | 'study' | 'bedroom' | 'entryway';

const skillClip = (room: SkillFolder, name: string): Media => {
  const path = `media/skills/${room}/skill-${name}`;
  return { src: `${path}.mp4`, poster: `${path}.jpg` };
};

export const introParts = '**TAO-0.5 Dual** is a Vision-Language-Action (VLA) foundation model designed to learn role-based household skills. It features five core architectural innovations: dual visual encoders, dual-modality force and tactile fusion, dual-arm action experts, dual action spaces, and dual-label trajectory scoring. Together, these innovations enable robots to perform diverse household tasks, from meal and beverage preparation to clothes folding and household organization.'.split('**');

export const site = {
  name: 'TAO-0.5 Dual',
  tagline: 'Embodied Intelligence for a Better Life',
  expansion: 'Towards Autonomous Operation',
  title: 'An Embodied VLA Foundation Model',
  description: introParts.join(''),
  hero: { src: 'media/main-video-en.mp4', poster: '' },
};

export const rooms: [Room & { tasks: [Task & { media: Media }, ...Task[]] }, ...Room[]] = [
  {
    id: "kitchen", name: "Kitchen", zh: "厨房", tasks: [
      {
        id: "congee", role: "Porridge Cook", name: "Porridge Cooking", steps: 21,
        description: "Scoop red beans, oats and rice into the pot, then add water and milk.",
        skills: ["Pick","Scoop","Carry","Pour","Place"], media: skillClip("kitchen", "congee"),
        successRate: "83.33%",
        subtasks: [
          { name: "Scoop Red Beans", steps: 5, successRate: "83.33%", instruction: "Scoop the red beans into the pot.", media: skillClip("kitchen", "congee-red-beans") },
          { name: "Scoop Oats", steps: 5, successRate: "100%", instruction: "Scoop the oats into the pot.", media: skillClip("kitchen", "congee-oats") },
          { name: "Scoop Rice", steps: 5, successRate: "100%", instruction: "Scoop the rice into the pot.", media: skillClip("kitchen", "congee-rice") },
          { name: "Pour Water", steps: 3, successRate: "100%", instruction: "Pour the water into the pot.", media: skillClip("kitchen", "congee-water") },
          { name: "Pour Milk", steps: 3, successRate: "100%", instruction: "Pour the milk into the pot.", media: skillClip("kitchen", "congee-milk") },
        ],
      },
      {
        id: "salad", role: "Salad Cook", name: "Salad Preparation", steps: 15,
        description: "Place enoki mushrooms, shredded cabbage and carrots on a plate, sprinkle garlic salt over the vegetables, then pour the vinaigrette over the salad.",
        skills: ["Pick","Carry","Place","Pour"], media: skillClip("kitchen", "salad"),
        successRate: "91.67%",
        subtasks: [
          { name: "Add Enoki Mushrooms", steps: 3, successRate: "100%", instruction: "Pick up the enoki mushrooms and place them on the plate.", media: skillClip("kitchen", "salad-enoki") },
          { name: "Add Shredded Cabbage", steps: 3, successRate: "100%", instruction: "Pick up the shredded cabbage and place them on the plate.", media: skillClip("kitchen", "salad-cabbage") },
          { name: "Add Shredded Carrots", steps: 3, successRate: "100%", instruction: "Pick up the shredded carrots and place them on the plate.", media: skillClip("kitchen", "salad-carrots") },
          { name: "Sprinkle Garlic Salt", steps: 3, successRate: "100%", instruction: "Sprinkle garlic salt over the vegetables and return the bottle.", media: skillClip("kitchen", "salad-seasoning") },
          { name: "Pour Vinaigrette", steps: 3, successRate: "91.67%", instruction: "Pour the vinaigrette over the salad and return the bottle.", media: skillClip("kitchen", "salad-oil") },
        ],
      },
      {
        id: "steaming", role: "Steam Cook", name: "Food Steaming", steps: 8, successRate: "80%",
        description: "Place an egg, a sweet potato and corn in the steamer, then cover it with the lid.",
        skills: ["Pick","Place","Insert"], media: skillClip("kitchen", "steaming"),
        subtasks: [
          { name: "Place Eggs in Steamer", steps: 2, successRate: "93.33%", instruction: "Pick up an egg and place it in the steamer.", media: skillClip("kitchen", "steaming-egg") },
          { name: "Place Sweet Potato in Steamer", steps: 2, successRate: "100%", instruction: "Pick up a sweet potato and place it in the steamer.", media: skillClip("kitchen", "steaming-sweet-potato") },
          { name: "Place Corn in Steamer", steps: 2, successRate: "100%", instruction: "Pick up the corn and place it in the steamer.", media: skillClip("kitchen", "steaming-corn") },
          { name: "Close Steamer Lid", steps: 2, successRate: "85%", instruction: "Lift the lid from the table and place it on the steamer.", media: skillClip("kitchen", "steaming-lid") },
        ],
      },
      {
        id: "rice-ball", role: "Quick-Meal Cook", name: "Microwave Reheating", steps: 9,
        description: "Place a rice ball in the microwave, start the heating cycle and take it out when ready.",
        skills: ["Pick","Place","Push","Press"], media: skillClip("kitchen", "rice-ball"),
        successRate: "83.33%",
        subtasks: [
          { name: "Place Rice Ball in Microwave", media: skillClip("kitchen", "rice-ball-load") },
          { name: "Close Door and Press Start", media: skillClip("kitchen", "rice-ball-start") },
          { name: "Open Door and Retrieve Food", media: skillClip("kitchen", "rice-ball-retrieve") },
          { name: "Serve a room-temperature rice ball", steps: 2, successRate: "96.67%", evaluationOnly: true },
          { name: "Microwave a rice ball", steps: 9, successRate: "83.33%", evaluationOnly: true },
        ],
      },
      {
        id: "plate-wiping", role: "Plate Cleaning Assistant", name: "Plate Cleaning", steps: 6,
        description: "Pick up the plate, wipe it with a sponge and place it on the rack.",
        skills: ["Pick","Wipe","Place"], media: skillClip("kitchen", "plate-wiping"),
        successRate: "38.89%",
        subtasks: [
          { name: "Grip Plate", steps: 2, successRate: "88.89%", instruction: "Lift the plate with both hands and steady it with the left hand.", media: skillClip("kitchen", "plate-pick") },
          { name: "Wipe Plate", steps: 3, successRate: "47.05%", instruction: "Pick up the sponge, wipe the plate and set the sponge down.", media: skillClip("kitchen", "plate-wipe") },
          { name: "Place Plate on Rack", steps: 1, successRate: "87.5%", instruction: "Place the cleaned plate on the rack.", media: skillClip("kitchen", "plate-rack") },
        ],
      },
    ],
  },
  {
    id: "dining", name: "Dining Room", zh: "餐厅", tasks: [
      {
        id: "americano", role: "Coffee Assistant", name: "Coffee Making", steps: 6, evaluatedTask: "Make a latte",
        description: "Retrieve a cup, dispense coffee from the machine and deliver the drink.",
        skills: ["Pick","Press","Place"], media: skillClip("dining-room", "americano"),
        successRate: "76%",
        subtasks: [
          { name: "Retrieve a Coffee Cup", steps: 3, successRate: "76%", instruction: "Pick up a cup for the coffee machine.", media: skillClip("dining-room", "americano-cup") },
          { name: "Dispense the Coffee", steps: 1, successRate: "92%", instruction: "Press the machine button to dispense the coffee.", media: skillClip("dining-room", "americano-dispense") },
          { name: "Deliver the Coffee", steps: 2, successRate: "90%", instruction: "Move the finished coffee to the handoff point.", media: skillClip("dining-room", "americano-deliver") },
        ],
      },
      {
        id: "tea-brewing", role: "Tea Assistant", name: "Chinese Tea Ceremony", steps: 17,
        description: "Scoop the tea leaves, add hot water, strain the brewed tea into a pot and pour it into cups.",
        skills: ["Pick","Scoop","Carry","Pour","Place","Insert","Push"], media: skillClip("dining-room", "tea-brewing"),
        successRate: "80%",
        subtasks: [
          { name: "Scoop Tea Leaves", steps: 5, successRate: "97.5%", instruction: "Scoop the tea leaves into the brewing vessel.", media: skillClip("dining-room", "tea-brewing-leaves") },
          { name: "Pour Hot Water", steps: 3, successRate: "95%", instruction: "Pour hot water over the tea leaves.", media: skillClip("dining-room", "tea-brewing-water") },
          { name: "Strain Tea into Pot", steps: 3, successRate: "100%", instruction: "Pour the brewed tea through the strainer into the pot.", media: skillClip("dining-room", "tea-brewing-decant") },
          { name: "Pour Tea into Cups", steps: 6, successRate: "87.5%", instruction: "Divide the tea among the cups.", media: skillClip("dining-room", "tea-brewing-serve") },
        ],
      },
      {
        id: "table-cleanup", role: "Dining Table Organizer", name: "Dining Table Organizing", steps: 12, evaluatedTask: "Tabletop cleanup", evaluationRoom: "Living Room",
        description: "Place the clean bowl in the basket, then empty the remaining bowls and place them in the basket.",
        skills: ["Pick","Carry","Pour","Place"], media: skillClip("dining-room", "table-cleanup"),
        successRate: "80%",
        subtasks: [
          { name: "Place Clean Bowl in Basket", media: skillClip("dining-room", "dishes-clean-bowl") },
          { name: "Empty Bowl", media: skillClip("dining-room", "dishes-empty") },
          { name: "Place Bowl into Basket", media: skillClip("dining-room", "dishes-return") },
          { name: "Throw tabletop waste into the bin", steps: 2, successRate: "43.75%", evaluationOnly: true },
          { name: "Clear the tabletop", steps: 12, successRate: "80%", evaluationOnly: true },
        ],
      },
    ],
  },
  {
    id: "study", name: "Study", zh: "书房", tasks: [
      {
        id: "desk-tidying", role: "Desk Organizer", name: "Desk Tidying", steps: 10,
        description: "Put the paper ball in the bin, hang up the headphones, put away the pen holder and turn the hourglass over.",
        skills: ["Pick","Place","Push","Hang","Flip"], media: skillClip("study", "desk-tidying"),
        subtasks: [
          { name: "Put Trash in Bin", steps: 2, successRate: "16.67%", instruction: "Pick up the paper ball and put it in the desk bin.", media: skillClip("study", "desk-tidying-paper-ball") },
          { name: "Hang Headphones", steps: 2, successRate: "100%", instruction: "Pick up the headphones and hang them on the stand.", media: skillClip("study", "desk-tidying-headphones") },
          { name: "Place Pen Holder on Bookshelf", steps: 2, successRate: "100%", instruction: "Move the pen holder from the desk to the bookshelf.", media: skillClip("study", "desk-tidying-pen-holder") },
          { name: "Flip Hourglass", steps: 3, successRate: "91.67%", instruction: "Turn the hourglass over.", media: skillClip("study", "desk-tidying-hourglass") },
          { name: "Straighten a picture frame", steps: 1, successRate: "66.67%", evaluationOnly: true },
        ],
      },
    ],
  },
  {
    id: "living", name: "Living Room", zh: "客厅", tasks: [
      {
        id: "bimanual-tea", role: "Beverage Serving Assistant", name: "Bimanual Pouring", steps: 7,
        description: "Use both hands together to pour tea into a cup.",
        skills: ["Pick","Pour","Place"], media: skillClip("living-room", "bimanual-tea"),
        successRate: "100%",
        subtasks: [
          { name: "Pour Tea with Both Hands", media: skillClip("living-room", "bimanual-tea"), steps: 7, successRate: "100%", instruction: "Use both arms to pour tea." },
        ],
      },
      {
        id: "coffee-table-tidying", role: "Table Organizer", name: "Coffee Table Tidying",
        description: "Place snacks and chips on a plate, set the bottle upright and slide the cup into its sleeve.",
        skills: ["Pick","Carry","Place","Insert"], media: skillClip("living-room", "coffee-table-tidying"),
        subtasks: [
          { name: "Place Snacks on Plate", steps: 3, successRate: "100%", instruction: "Pick up the cake with one arm and place it on the plate.", media: skillClip("living-room", "coffee-table-tidying-cake") },
          { name: "Adjust Bottle Upright", steps: 2, successRate: "100%", instruction: "Grasp the bottle by the cap and set it upright.", media: skillClip("living-room", "coffee-table-tidying-bottle") },
          { name: "Insert Cup", steps: 2, successRate: "85.4%", instruction: "Pick up the coffee cup and insert it into the sleeve.", media: skillClip("living-room", "coffee-table-tidying-cup-sleeve") },
          { name: "Pick Chips and Place on Plate", steps: 3, successRate: "100%", instruction: "Pick up the chips with one arm and place them on the plate.", media: skillClip("living-room", "coffee-table-tidying-chips") },
          { name: "Plate a cherry tomato", steps: 3, successRate: "100%", evaluationOnly: true },
        ],
      },
    ],
  },
  {
    id: "bedroom", name: "Bedroom", zh: "卧室", tasks: [
      {
        id: "garment-folding", role: "Laundry Folding Assistant", name: "Clothes Folding", steps: 9,
        description: "Spread the T-shirt flat, then fold it for storage.",
        skills: ["Pick","Expand","Fold","Pull"], media: skillClip("bedroom", "garment-folding"),
        successRate: "58.33%",
        subtasks: [
          { name: "Spread Out T-Shirt", steps: 2, successRate: "91.67%", instruction: "Spread the T-shirt flat on the table.", media: skillClip("bedroom", "garment-folding-spread") },
          { name: "Fold T-Shirt", steps: 7, successRate: "58.33%", instruction: "Fold the T-shirt after spreading it flat.", media: skillClip("bedroom", "garment-folding-fold") },
        ],
      },
    ],
  },
  {
    id: "entryway", name: "Entryway", zh: "玄关", tasks: [
      {
        id: "greetings", role: "Guest Greeter", name: "Guest Greeting", steps: 2,
        description: "Switch between a high five and a handshake when greeting a guest.",
        skills: ["Gesture Interaction"], media: skillClip("entryway", "greetings"),
        successRate: "93.75%",
        subtasks: [
          { name: "High-Five Interaction", steps: 1, successRate: "100%", instruction: "High-five the guest.", media: skillClip("entryway", "greetings-high-five") },
          { name: "Respond with a Handshake", steps: 1, successRate: "100%", instruction: "Shake hands with the guest.", media: skillClip("entryway", "greetings-handshake") },
        ],
      },
    ],
  },
  {
    id: "bathroom", name: "Bathroom", zh: "卫生间", tasks: [
    ],
  },
  {
    id: "balcony", name: "Balcony", zh: "阳台", tasks: [
    ],
  },
];

export type ArchitectureFeature = {
  id: string;
  title: string;
  tone: "blue" | "teal" | "violet" | "amber" | "rose";
  detail: string;
  regions?: [left: number, top: number, width: number, height: number][];
  link?: { href: string; label: string };
};

export const model: ArchitectureFeature[] = [
  {
    id: 'vision', title: 'Dual Visual Encoders', tone: 'teal',
    detail: 'SigLIP extracts semantic features, while DINOv2 provides geometry-aware visual features. Aligned geometric features enter the backbone through a residual connection and reach the action experts through a bypass.',
    regions: [[10.75, 10, 12.72, 26]],
  },
  {
    id: 'contact', title: 'Dual-Modality Force and Tactile Fusion', tone: 'rose',
    detail: 'Force and tactile signals are encoded separately and fused with vision, language, and robot state. The fast–slow action expert leverages contact feedback to adapt actions during contact-rich manipulation.',
    regions: [[2.55, 62, 21.25, 20.16]],
  },
  {
    id: 'arms', title: 'Dual-Arm Action Experts', tone: 'blue',
    detail: 'Intent routing activates the left-arm, right-arm, or both DiT experts on a shared vision–language backbone. Dedicated action experts enable arm-specific action generation, cross-arm skill reuse, and coordinated bimanual manipulation.',
    regions: [[35.6, 12.63, 30.8, 70.53]],
  },
  {
    id: 'space', title: 'Dual Action Spaces', tone: 'violet',
    detail: 'A learnable embodiment prompt enables action generation in either joint space or end-effector pose space, supporting unified training and cross-embodiment skill transfer.',
    regions: [[68.42, 10, 11.94, 55.5], [45.3, 3.55, 11.45, 5.4]],
  },
  {
    id: 'trajectory', title: 'Dual-Label Trajectory Scoring', tone: 'amber',
    detail: 'A trajectory discriminator learns from successful trajectories as positive examples and failed trajectories as negative examples. At inference time, it scores the trajectories proposed by the policy and selects the highest-scoring one for execution.',
    regions: [[80.87, 10, 16.72, 74.15], [68.42, 66.95, 12.45, 17.2]],
  },
];

export const papers: Paper[] = [
  {
    name: 'TAO-DA',
    title: 'Towards Autonomous Operation — A Dual-Arm Vision-Language-Action Model for Coordinated Manipulation',
    href: 'https://arxiv.org/abs/2609.33197',
  },
  {
    name: 'TAO-Force',
    title: 'Unifying Force-Aware Perception and Fast-Slow Control for Contact-Rich Manipulation',
    href: 'https://arxiv.org/abs/2609.18497',
  },
  {
    name: 'VLA-RAIL',
    title: 'A Real-Time Asynchronous Inference Linker for VLA Models and Robots',
    href: 'https://arxiv.org/abs/2512.24673',
  },
];

export const training: ArchitectureFeature[] = [
  {
    id: 'interfaces', tone: 'blue', title: 'Unified Interface', detail: 'Standardized data formats, model registration, and training entry points simplify integration across models and datasets.',
    regions: [[86.4, 3.8, 10.25, 92.8]],
  },
  {
    id: 'configuration', tone: 'violet', title: 'Configuration-Driven Model Composition', detail: 'A shared configuration format decouples the vision–language backbone from the action head, making it easy to swap components and test new configurations.',
    regions: [[3.45, 3.8, 10.2, 92.8]],
  },
  {
    id: 'embodied-models', tone: 'teal', title: 'Multi-Model Support', detail: 'The framework supports multiple embodied models, including GR00T, π₀, π₀.₅, and Xiaomi-Robotics.',
    regions: [[18.45, 30.95, 63.35, 36.2]],
  },
  {
    id: 'modalities', tone: 'amber', title: 'Multimodal Data Pipeline', detail: 'The pipeline handles RGB images, depth, language instructions, and force and tactile signals. Its extensible interface accommodates additional modalities.',
    regions: [[18.45, 3, 63.35, 23.2]],
  },
  {
    id: 'training-strategies', tone: 'violet', title: 'Flexible Training Strategies', detail: 'The framework supports full fine-tuning, LoRA, and mixed-precision training, as well as distributed training with DeepSpeed ZeRO or FSDP.',
    regions: [[18.45, 71.42, 63.35, 25.15]],
  },
  {
    id: 'deployment', tone: 'rose', title: 'Open-RAIL Compatibility', detail: 'Models built with the framework can be deployed to real robots in one click via Open-RAIL.',
    link: { href: team.rail, label: 'Deploy with Open-RAIL' },
  },
];

export const trainingData: TrainingData = {
  distributionTitle: 'Data source distribution',
  // Hour shares are scaled to a 10,000-hour baseline for the release estimate.
  distribution: [
    { key: 'public-real', label: 'Open-Source Real-Robot Data', trajectories: 452165, normalizedHours: 8491.77 },
    { key: 'in-house', label: 'Self-Collected High-Quality Household Data', trajectories: 125297, normalizedHours: 1266.52 },
    { key: 'simulation', label: 'Open-Source Simulation Data', trajectories: 129769, normalizedHours: 241.71 },
  ],
  embodiments: [
    { name: 'AGIBOT G1', layout: 'dual' },
    { name: 'I2RT YAM (Bimanual)', layout: 'dual' },
    { name: 'AGIBOT G2', layout: 'dual' },
    { name: 'China Mobile LingXi', layout: 'dual' },
    { name: 'AgileX COBOT MAGIC', layout: 'dual' },
    { name: 'Galaxea R1 Lite', layout: 'dual' },
    { name: 'AI² Robotics AlphaBot 2', layout: 'dual' },
    { name: 'Leju KUAVO 4', layout: 'dual' },
    { name: 'Unitree G1', layout: 'dual' },
    { name: 'X-Humanoid Tienkung', layout: 'dual' },
    { name: 'AgileX Modular ALOHA', layout: 'dual' },
    { name: 'AIRBOT MMK2', layout: 'dual' },
    { name: 'Galbot G1', layout: 'dual' },
    { name: 'ARX X5', layout: 'single' },
    { name: 'X-Humanoid Tianyi', layout: 'dual' },
    { name: 'Universal Robots UR5', layout: 'single' },
    { name: 'Franka Robotics', layout: 'single' },
    { name: 'Galaxea R1 Pro', layout: 'dual' },
    { name: 'NAVIAI-WA2', layout: 'dual' },
  ],
};

export const application: ApplicationSection = {
  name: 'China Mobile StarChef',
  summary: 'China Mobile StarChef serves freshly prepared coffee to travelers at Hangzhou West Railway Station. The robot makes each drink to order and hands it directly to the customer.',
  media: { src: 'media/starchef.mp4', poster: '' },
  locations: ['Hangzhou West Railway Station'],
  workflow: [
    { title: 'Pick Up a Cup', detail: 'Once a customer places an order, the robot retrieves a cup.' },
    { title: 'Add Ice for Iced Drinks', detail: 'For an iced drink, the robot adds ice to the cup.' },
    { title: 'Prepare the Coffee', detail: 'The robot operates the coffee machine to prepare the drink.' },
    { title: 'Serve the Drink', detail: 'The robot passes the finished drink to the customer.' },
  ],
};

export const resources: Resource[] = [
  { label: 'Technical introduction', detail: 'Model architecture and training framework', href: '#model' },
  { label: 'Related papers', detail: 'TAO-DA, TAO-Force, and VLA-RAIL preprints', href: '#papers' },
//   { label: 'Official press release', detail: 'Release announcement' },
//   { label: 'Media assets', detail: 'Press images and videos' },
];

export const tao05: ModelVersion = {
  id: 'tao-0.5',
  label: site.name,
  status: 'published',
  path: 'models/tao-0.5/',
  meta: {
    title: `${site.name} | ${site.title}`,
    description: site.description,
  },
  name: site.name,
  title: site.title,
  tagline: site.tagline,
  expansion: site.expansion,
  description: site.description,
  introParts,
  hero: site.hero,
  floorPlan: 'media/household-floor-plan.png',
  rooms,
  model: {
    file: 'media/model-architecture.jpg',
    width: 4176,
    height: 1527,
    alt: 'Multimodal inputs feed dual visual encoders and dual-arm action experts, followed by action-space and trajectory selection.',
    features: model,
  },
  training: {
    file: 'media/training-framework.jpg',
    width: 4324,
    height: 2118,
    alt: 'Configuration and registration connect the data, model, and training pipelines through unified interfaces.',
    features: training,
    data: trainingData,
  },
  application,
  papers,
  resources,
};
