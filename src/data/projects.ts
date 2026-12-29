// group: 'research' | 'hackathon' | 'elsewhere'. Leave year, text or href empty to omit them.
export type Project = { title: string; group: string; year: string; icon: string; tag: string; text: string; href: string; photos?: string[] }

const p = (group: string, year: string, title: string, icon: string, tag: string, text: string, href: string, photos?: string[]): Project =>
  ({ group, year, title, icon, tag, text, href, photos })

export const projects: Project[] = [
  p('research', '2026', 'RADISH', 'scan', 'BodyMaps · Johns Hopkins', 'A platform for learning to read 3D CT scans and detecting what is in them. Oral talk at RSNA 2026.', 'https://bodymaps.wse.jhu.edu/'),
  p('research', '2025', 'Polygone', 'leaf', 'Hopkins iGEM', 'Enzymes against the microplastics that build up in farmed fish.', 'https://2025.igem.wiki/hopkins/'),
  p('research', '2024', 'CaddisGraft', 'dna', 'Hopkins iGEM', 'A silk-based surgical mesh inspired by caddisflies.', 'https://2024.igem.wiki/hopkins/'),
  p('research', '2023', 'Caddisilk', 'dna', 'Hopkins iGEM', 'Making the silk proteins of caddisfly larvae.', 'https://2023.igem.wiki/hopkins/'),
  p('research', '', 'Compressing a genome', 'fold', 'E-portfolio', '', 'https://jhu.digication.com/lucy-wu-genome/about-me/published'),
  p('research', '', 'London train network', 'train', 'Network science', 'Looking at London’s railways as a graph.', 'https://bdpedigo.github.io/networks-course/projects/wu.html'),
  p('hackathon', '2026', 'ChromaChord', 'note', 'TreeHacks · 3rd Grand Prize, Suno Best Musical Hack', 'A jazz assistant that listens as you improvise and suggests where to go next.', 'https://devpost.com/software/chromachord', []),
  p('hackathon', '2025', 'Caren AI', 'phone', 'TreeHacks', 'An AI voice agent that helps patients appeal denied insurance claims.', 'https://devpost.com/software/caren-ai'),
  p('hackathon', '2024', 'QuestBridge AI', 'bridge', 'HoyaHacks', '', ''),
  p('hackathon', '2023', 'SentiShelter', 'house', 'Technica', 'Sentiment analysis of how people talk about climate change and housing.', 'https://devpost.com/software/sentishelter'),
  p('hackathon', '2023', 'recoverWrite', 'pen', 'HopHacks', 'Journaling to support recovery after a stroke.', 'https://devpost.com/software/recoverwrite'),
  p('hackathon', '2022', 'Konvert', 'leaf', 'GreenHacks', '', 'https://www.greenhacksjhu.com/past-events/fall-2022'),
  p('elsewhere', '', 'Defense Tech Fellowship', 'play', 'Palantir · video', '', 'https://youtu.be/k6fHQhyOvXU'),
  p('elsewhere', '', 'Graphic design', 'brush', 'Portfolio', '', 'https://tinyurl.com/lucywudesigns'),
]
