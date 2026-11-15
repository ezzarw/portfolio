export type Lang = 'id' | 'en';

/**
 * Exact Indonesian -> English translation pairs for instant, zero-API
 * bidirectional switching across the portfolio.
 */
export const ID_TO_EN: Record<string, string> = {
  // Hero
  'Mengawali langkah di dunia rekayasa perangkat lunak dengan fokus pada pengembangan kode yang efisien, otomatisasi alur kerja (DevOps), serta integrasi keamanan sejak dini (DevSecOps) untuk membangun sistem yang andal dan aman.':
    'Starting out in software engineering with a focus on efficient code, workflow automation (DevOps), and security-by-design (DevSecOps) to build reliable and secure systems.',
  'Kompetisi & CTF': 'Competitions & CTF',
  'Proyek Selesai': 'Projects Shipped',
  'Labs & Eksplorasi': 'Labs & Explorations',

  // Companies
  'Komunitas & tim tempat belajar dan berkontribusi.':
    'Communities & teams where I learn and contribute.',

  // Experience
  '1 role · Incoming Associate Software Engineer':
    '1 role · Incoming Associate Software Engineer',
  'Mengembangkan dan memelihara modul platform teknologi pendidikan tinggi (EdTech) untuk mendukung digitalisasi sistem akademik dan tata kelola perguruan tinggi di Indonesia.':
    'Developing and maintaining higher-education technology (EdTech) platform modules to support academic system digitalization and university governance in Indonesia.',
  'Berkontribusi dalam pengembangan solusi digital akademik yang digunakan oleh berbagai perguruan tinggi.':
    'Contributing to the development of digital academic solutions used across Indonesian universities.',
  'Menerapkan standar praktik terbaik rekayasa perangkat lunak, pengujian, dan kolaborasi tim yang terstruktur.':
    'Applying software engineering best practices, testing standards, and structured team collaboration.',
  'Kunjungi SEVIMA': 'Visit SEVIMA',

  // Education
  '2 instansi · Sekolah Menengah Kejuruan & Pelatihan':
    '2 institutions · Vocational High School & Training',
  'Sekolah Menengah Kejuruan (SMK) · Sistem Informasi Jaringan dan Aplikasi (SIJA)':
    'Vocational High School (SMK) · Information Systems, Networks & Applications (SIJA)',
  'Program kejuruan 4 tahun berfokus pada rekayasa perangkat lunak, arsitektur jaringan komputer, administrasi server Linux, cloud computing, dan cyber security.':
    'A 4-year vocational program focused on software engineering, computer network architecture, Linux server administration, cloud computing, and cyber security.',
  'Aktif mengasah kemampuan kompetisi CTF, pengujian penetrasi sistem, dan hardening infrastruktur jaringan.':
    'Actively sharpening skills in CTF competitions, penetration testing, and network infrastructure hardening.',
  'Fokus Kejuruan': 'Vocational Focus',
  'Komunitas Aktif': 'Active Communities',
  'Pelatihan intensif implementasi teknologi open source, kontainerisasi dengan Podman & Docker, Linux server automation, dan orkestrasi cloud.':
    'Intensive training on open-source technologies, containerization with Podman & Docker, Linux server automation, and cloud orchestration.',
  'Praktik Lab': 'Lab Practice',

  // Projects
  'Solusi digital untuk permasalahan pengelolaan arsip-arsip sekolah di SMP Negeri 1 Waru yang sebelumnya masih dikelola secara offline dan menumpuk, sehingga dibangun sistem berbasis web bernama Spentaru Archive System.':
    'A digital solution for school archive management at SMP Negeri 1 Waru, replacing manual offline paper piles with a structured web application: Spentaru Archive System.',
  'Berperan sebagai DevOps Engineer & Backend Engineer.':
    'Served as DevOps Engineer & Backend Engineer.',

  // Competitions
  '11 kompetisi': '11 competitions',
  'Lihat 8 kompetisi lainnya (11)': 'Show 8 more competitions (11)',
  'Tampilkan lebih sedikit': 'Show less',
  'Lihat di Google Drive': 'View on Google Drive',
  'Finalis': 'Finalist',
  'Juara 3': '3rd Place',
  'Peserta': 'Participant',
  'Nasional': 'National',
  'Nasional (PTN)': 'National (University)',
  'Internasional': 'International',
  'Provinsi': 'Provincial',
  'Okt 2025': 'Oct 2025',
  'Des 2025': 'Dec 2025',
  'No. Sertifikat': 'Certificate No.',
  'Tim': 'Team',
  'Sertifikat Top 14 Steven Capture The Flag (SCTF) Tingkat Nasional 2026 (Tim: SCS - mon0xside) di Kampus IIB Darmajaya.':
    'Top 14 Certificate at National Steven Capture The Flag (SCTF) 2026 (Team: SCS - mon0xside) at IIB Darmajaya.',
  'Sertifikat Finalis Kategori SMA/SMK kompetisi hacking nasional Cyber Jawara 2025 (Tim: Murid DWP) di Bogor.':
    'High School Finalist Certificate at Cyber Jawara 2025 National Hacking Competition (Team: Murid DWP) in Bogor.',
  'Sertifikat Finalis kompetisi Capture The Flag ARA 7.0 Institut Teknologi Sepuluh Nopember.':
    'Finalist Certificate at ARA 7.0 Capture The Flag Competition, Institut Teknologi Sepuluh Nopember (ITS).',
  'Sertifikat Finalis Lomba Cyber Security FITCOM 3.0 (Faculty of Informatics Technology Competition) Universitas Dinamika.':
    'Finalist Certificate at FITCOM 3.0 Cyber Security Competition, Universitas Dinamika.',
  'Sertifikat Juara 3 (3rd Place Winner) pada International Code Olympiad 2025 Innovation Challenge: Web Development.':
    '3rd Place Winner Certificate at International Code Olympiad 2025 Innovation Challenge: Web Development.',
  'Sertifikat apresiasi partisipasi pada kompetisi Capture The Flag Arkavidia 10.0 ITB.':
    'Certificate of Participation at Arkavidia 10.0 Capture The Flag Competition, Institut Teknologi Bandung (ITB).',
  'Sertifikat peserta Lomba Waskita Manunggal Siber TA 2026 di Pussiberad Jakarta.':
    'Participant Certificate at Waskita Manunggal Siber TA 2026 Competition, Pussiberad Jakarta.',
  'Sertifikat peserta kompetisi keamanan siber NETCOMP 4.0 Universitas Gadjah Mada (Tim: Kata ketua nama tim nya bebas).':
    'Participant Certificate at NETCOMP 4.0 Cybersecurity Competition, Universitas Gadjah Mada (Team: Kata ketua nama tim nya bebas).',
  'Sertifikat peserta kompetisi Capture The Flag (CTF) COMPFEST 17 Universitas Indonesia.':
    'Participant Certificate at COMPFEST 17 Capture The Flag (CTF) Competition, Universitas Indonesia.',
  'Sertifikat peserta National IT Competition Web Design Kategori SMA/SMK/MA pada Informatics Vocational Festival 2025.':
    'Participant Certificate at National IT Competition Web Design (High School Category), Informatics Vocational Festival 2025.',
  'Sertifikat resmi peserta Jatim Cybersecurity Competition (JCC) 2025 dengan tanda tangan elektronik BSrE-BSSN.':
    'Official Participant Certificate at East Java Cybersecurity Competition (JCC) 2025 with BSrE-BSSN digital signature.',

  // Skills
  'Untuk membuat web app lebih cepat, karena monolith dan mudah dipakai':
    'Used to build web apps rapidly thanks to its cohesive monolith architecture and developer ergonomics.',
  'Untuk monitoring, security, dan tunneling':
    'Used for edge monitoring, DNS security, and secure tunneling.',
  'Webserver andalan, lebih siap pakai di industri daripada Apache':
    'Go-to production web server and reverse proxy for high-concurrency workloads.',
  'Sebagai version control untuk menyimpan dan mengelola kode project serta ci cd':
    'Used for version control, code collaboration, and CI/CD automation.',
  'sangat membantu untuk project yang gak mau ribet deploymentnya':
    'Essential for reproducible environments and hassle-free deployments.',
  'Hermes agent, agentic AI yang selalu saya gunakan, untuk memudahkan project':
    'Agentic AI assistant I use daily to accelerate engineering workflows.',
  'Sebagai operating system, ringan, dan hobi':
    'Daily driver OS — lightweight, customizable, and deeply rewarding to tinker with.',
  'Database basic untuk project kecil':
    'Reliable relational database for lightweight and standard web projects.',
  'Database jika project biasanya menggunakan agentic AI karena mudah':
    'Preferred relational database for scalable apps and AI-assisted projects.',

  // Gear
  'Daily driver laptop untuk backend development, container orchestration, CTF & exploit labs, serta kompilasi cepat.':
    'Daily driver laptop for backend development, container orchestration, CTF & exploit labs, and fast builds.',
  'Layar bawaan 144Hz yang mulus, tajam, dan responsif buat multitasking window tiling dan sesi ngoding maraton.':
    'Smooth, sharp 144Hz built-in display built for tiling window multitasking and marathon coding sessions.',
  'Mouse wireless ergonomis yang senyap tanpa klik berisik, andalan saat fokus deep-work di malam hari.':
    'Silent-click ergonomic wireless mouse for distraction-free late-night deep work.',
  'Btw I use Arch. Fondasi sistem utama tanpa bloatware, memberikan kontrol granular penuh atas kernel, memory, dan network stack.':
    'Btw I use Arch. Bloat-free core OS giving full granular control over the kernel, memory, and network stack.',
  'Workflow tiling Wayland yang fluid dan ultra-cepat dengan animasi modern, multi-workspace efisien, dan estetika kustom.':
    'Fluid, ultra-fast Wayland tiling workflow with modern animations, efficient workspaces, and custom aesthetics.',
  'Terminal emulator super kencang berbasis GPU rendering dengan tampilan blur elegan yang selaras dengan tema desktop.':
    'GPU-accelerated terminal emulator with sleek blur transparency matching the desktop rice.',
  'Kombinasi shell interaktif dan terminal multiplexer untuk navigasi sesi paralel, remote server, dan otomasi alur kerja.':
    'Interactive shell and terminal multiplexer combo for parallel sessions, remote servers, and workflow automation.',
  'Editor utama dengan ekosistem LazyVim yang ringan dan responsif instan di terminal, dikonfigurasi penuh dengan LSP & autocompletion.':
    'Primary terminal editor powered by LazyVim — lightweight, instant startup, full LSP & autocompletion.',
  'Lingkungan kontainerisasi rootless untuk isolasi project, deployment lokal, serta container pentest Kali Linux yang aman.':
    'Rootless containerization environment for project isolation, local deployments, and a secure Kali Linux pentest container.',
  'Navigasi git branch, staging hunk, dan commit interaktif secepat kilat langsung dari terminal.':
    'Lightning-fast git branch navigation, hunk staging, and interactive commits right inside the terminal.',
  'TWS andalan peredam bising untuk memblokir distraksi sekitar waktu fokus memecahkan challenge dan merancang arsitektur.':
    'Noise-cancelling TWS earbuds to block distractions while solving CTF challenges and designing architectures.',
};

const norm = (s: string) => s.replace(/\s+/g, ' ').trim();

const buildMap = (dir: Lang): Map<string, string> => {
  const m = new Map<string, string>();
  for (const [idStr, enStr] of Object.entries(ID_TO_EN)) {
    if (dir === 'en') {
      m.set(norm(idStr), enStr);
    } else {
      m.set(norm(enStr), idStr);
    }
  }
  return m;
};

const EN_MAP = buildMap('en');
const ID_MAP = buildMap('id');

/**
 * Applies `id` or `en` translation synchronously across visible text nodes
 * and updates dynamic UI toggles + document metadata.
 */
export function applyLang(lang: Lang): void {
  const map = lang === 'en' ? EN_MAP : ID_MAP;
  const root = document.body;
  if (!root) return;

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const p = node.parentElement;
      if (!p) return NodeFilter.FILTER_REJECT;
      const tag = p.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') {
        return NodeFilter.FILTER_REJECT;
      }
      return node.nodeValue && node.nodeValue.trim()
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_SKIP;
    },
  });

  let n: Node | null;
  while ((n = walker.nextNode())) {
    const raw = n.nodeValue || '';
    const key = norm(raw);
    const direct = map.get(key);
    if (direct) {
      const lead = raw.match(/^\s*/)?.[0] || '';
      const trail = raw.match(/\s*$/)?.[0] || '';
      n.nodeValue = `${lead}${direct}${trail}`;
      continue;
    }
    const dashMatch = raw.match(/^(\s*—\s*)(.+?)(\s*)$/);
    if (dashMatch) {
      const translated = map.get(norm(dashMatch[2]));
      if (translated) {
        n.nodeValue = `${dashMatch[1]}${translated}${dashMatch[3]}`;
      }
    }
  }

  // Keep competition expand button label synced with its expanded state
  const compToggle = document.querySelector('[data-comp-toggle]') as HTMLButtonElement | null;
  if (compToggle) {
    const expanded = compToggle.getAttribute('aria-expanded') === 'true';
    const total = compToggle.dataset.total || '11';
    const extra = Math.max(0, Number(total) - 3);
    compToggle.textContent = expanded
      ? lang === 'en'
        ? 'Show less'
        : 'Tampilkan lebih sedikit'
      : lang === 'en'
        ? `Show ${extra} more competitions (${total})`
        : `Lihat ${extra} kompetisi lainnya (${total})`;
  }

  // Update switcher button UI
  document.querySelectorAll<HTMLButtonElement>('[data-i18n-toggle]').forEach((btn) => {
    btn.dataset.currentLang = lang;
    btn.setAttribute('aria-label', lang === 'en' ? 'Switch language to Indonesian' : 'Ganti bahasa ke Inggris');
    btn.querySelectorAll<HTMLElement>('[data-lang-opt]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.langOpt === lang);
    });
  });

  document.documentElement.lang = lang;
  document.documentElement.dataset.lang = lang;
}
