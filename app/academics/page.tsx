import Link from 'next/link'
import { CTAButton } from '@/components/CTAButton'

const curriculumLevels = [
  {
    level: 'Early Years & Nursery',
    age: 'Ages 3–5',
    icon: '🌱',
    color: '#0A3D3C',
    bg: '#E8F4F3',
    subjects: [
      'Phonics & Early Literacy',
      'Numeracy Foundations',
      'Creative Arts & Music',
      'Physical Development',
      'Personal, Social & Emotional Development',
      'Understanding the World',
      'Outdoor Learning & Nature Play',
    ],
    description: 'Play-based curriculum following the EYFS framework, nurturing curiosity and building foundational skills in a warm, stimulating environment.',
  },
  {
    level: 'Primary (Years 1–6)',
    age: 'Ages 5–11',
    icon: '📚',
    color: '#145452',
    bg: '#E8F4F3',
    subjects: [
      'English Language & Literature',
      'Mathematics',
      'Science',
      'Social Studies (Nigerian & Global)',
      'ICT & Digital Literacy',
      'Creative Arts & Design',
      'Music & Performing Arts',
      'Physical Education',
      'French Language',
      'Religious & Moral Education',
    ],
    description: 'Blended Nigerian-British curriculum preparing pupils for Common Entrance and Cambridge Primary Checkpoint, with emphasis on critical thinking and character formation.',
  },
  {
    level: 'Junior Secondary (JSS 1–3)',
    age: 'Ages 11–14',
    icon: '🔬',
    color: '#0077FF',
    bg: '#E8F4FF',
    subjects: [
      'English Studies',
      'Mathematics',
      'Basic Science & Technology',
      'Pre-Vocational Studies',
      'National Values Education',
      'Cultural & Creative Arts',
      'Business Studies',
      'French Language',
      'Computer Science/ICT',
      'Physical & Health Education',
    ],
    description: 'BECE-focused curriculum with enriched STEM pathways, introducing specialist teachers and dedicated science laboratories for hands-on inquiry.',
  },
  {
    level: 'Senior Secondary (SS 1–3)',
    age: 'Ages 14–17',
    icon: '🎓',
    color: '#F45B5B',
    bg: '#FFF0F0',
    subjects: [
      'Core: English Language, Mathematics, Civic Education',
      'Science: Physics, Chemistry, Biology, Further Mathematics',
      'Technology: Computer Science, Technical Drawing, Data Processing',
      'Humanities: Literature, Government, History, Geography, CRS/IRS',
      'Business: Economics, Commerce, Accounting, Entrepreneurship',
      'Creative: Visual Arts, Music, French',
      'Vocational: Catering, Fashion, Agricultural Science',
    ],
    description: 'WAEC/NECO & Cambridge IGCSE dual-track preparation. Specialist pathways in Sciences, Arts, and Commercial streams with dedicated college counselling.',
  },
]

const academicFeatures = [
  {
    title: 'Cambridge Accredited',
    description: 'Registered Cambridge International School offering IGCSE and A-Level pathways alongside Nigerian curriculum.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'STEM Excellence',
    description: 'Modern science laboratories, coding & robotics club, and annual STEM fair with industry mentors.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
  {
    title: 'Small Class Sizes',
    description: '15:1 student-teacher ratio in Primary, 20:1 in Secondary — ensuring personalized attention for every learner.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: 'College Counselling',
    description: 'Dedicated guidance team for university applications (local & international), scholarship support, and career profiling from JSS 3.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
]

const achievements = [
  { metric: '98%', label: 'WAEC/NECO Pass Rate (5+ Credits incl. Math & English)' },
  { metric: '100%', label: 'Cambridge IGCSE Pass Rate (A*–C)' },
  { metric: '40+', label: 'Years of Academic Excellence' },
  { metric: '500+', label: 'Alumni in Top Universities Worldwide' },
]

export default function AcademicsPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section id="academics-hero" className="relative min-h-[50vh] flex items-center justify-center overflow-hidden" aria-labelledby="academics-hero-title">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light to-primary z-0" />
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("/campus-hero.jpg")', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="relative z-10 container px-4 py-20 text-center">
          <span className="section-tag" style={{ color: '#F45B5B' }}>Academic Excellence</span>
          <h1 id="academics-hero-title" className="font-display hero-title animate-fade-in-up mt-4" style={{ color: '#FEF8F0' }}>
            Where Learning Takes Flight
          </h1>
          <p className="hero-subtitle animate-fade-in-up delay-1 max-w-3xl mx-auto" style={{ color: 'rgba(254, 248, 240, 0.9)' }}>
            A blended Nigerian-British curriculum that nurtures intellectual curiosity, builds character, and prepares every child for global opportunities.
          </p>
          <div className="flex flex-wrap gap-4 justify-center mt-10 animate-fade-in-up delay-2">
            <CTAButton href="/admissions" variant="primary">Start Application</CTAButton>
            <Link href="/contact" className="btn btn-ghost text-lg px-8 py-3" style={{ borderColor: '#FEF8F0', color: '#FEF8F0' }}>
              Request Prospectus
            </Link>
          </div>
        </div>
      </section>

      {/* Academic Philosophy */}
      <section id="philosophy" className="section" aria-labelledby="philosophy-title">
        <div className="container">
          <header className="section-header animate-fade-in-up text-center">
            <span className="section-tag">Our Approach</span>
            <h2 id="philosophy-title" className="section-title font-display">Educational Philosophy</h2>
          </header>
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 mt-12">
            <article className="animate-fade-in-up">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Holistic Development</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                We believe education extends beyond examinations. Our curriculum integrates academic rigour with character education, leadership development, and service learning — shaping graduates who are intellectually capable, morally grounded, and socially responsible.
              </p>
            </article>
            <article className="animate-fade-in-up delay-1">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Personalised Learning</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                Small class sizes, differentiated instruction, and regular formative assessment allow our teachers to meet each child at their point of need — stretching the able and supporting the developing learner with equal care.
              </p>
            </article>
            <article className="animate-fade-in-up delay-2">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Global Standards, Local Roots</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our blended curriculum delivers the best of Nigerian educational heritage and British academic standards. Students sit WAEC, NECO, BECE, and Cambridge Checkpoint/IGCSE — opening doors to universities worldwide while staying rooted in Nigerian culture.
              </p>
            </article>
            <article className="animate-fade-in-up delay-3">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Future-Ready Skills</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                From coding and robotics in Primary to entrepreneurship and data literacy in Secondary, we embed 21st-century competencies across all year groups. Our graduates leave with digital fluency, critical thinking, and the adaptability to thrive in a changing world.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Curriculum by Level */}
      <section id="curriculum" className="section bg-gray-50" aria-labelledby="curriculum-title">
        <div className="container">
          <header className="section-header animate-fade-in-up text-center">
            <span className="section-tag">Curriculum</span>
            <h2 id="curriculum-title" className="section-title font-display">Learning Journey by Stage</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mt-4">Progressive, age-appropriate pathways from Nursery to Sixth Form</p>
          </header>
          <div className="space-y-16 mt-12">
            {curriculumLevels.map((level, index) => (
              <article key={level.level} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="md:flex">
                  {/* Level Header */}
                  <div className="md:w-2/5 p-8 flex flex-col justify-center" style={{ background: level.bg }}>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl" style={{ background: 'white', boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }}>
                        {level.icon}
                      </div>
                      <div>
                        <h3 className="font-display text-2xl md:text-3xl" style={{ color: level.color }}>{level.level}</h3>
                        <p className="text-lg font-medium mt-1" style={{ color: level.color }}>{level.age}</p>
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{level.description}</p>
                  </div>
                  {/* Subjects Grid */}
                  <div className="md:w-3/5 p-8">
                    <h4 className="font-semibold text-gray-900 mb-6">Subjects Offered</h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {level.subjects.map((subject, i) => (
                        <span key={i} className="px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 hover:shadow-md cursor-default" style={{ background: level.bg, color: level.color, border: `1px solid ${level.color}33` }}>
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Distinctions */}
      <section id="distinctions" className="section" aria-labelledby="distinctions-title">
        <div className="container">
          <header className="section-header animate-fade-in-up text-center">
            <span className="section-tag">Why Hillcrest Academics</span>
            <h2 id="distinctions-title" className="section-title font-display">Academic Distinctions</h2>
          </header>
          <div className="feature-grid mt-12">
            {academicFeatures.map((feature, i) => (
              <article key={feature.title} className="feature-card animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="feature-icon" style={{ background: 'linear-gradient(135deg, #0A3D3C, #145452)' }}>
                  {feature.icon}
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-text">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Stats */}
      <section id="achievements" className="section bg-gray-900" aria-labelledby="achievements-title" style={{ color: '#FEF8F0' }}>
        <div className="container">
          <header className="section-header animate-fade-in-up text-center" style={{ color: '#FEF8F0' }}>
            <span className="section-tag" style={{ color: '#F45B5B' }}>Results</span>
            <h2 id="achievements-title" className="section-title font-display" style={{ color: '#FEF8F0' }}>Measurable Excellence</h2>
          </header>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mt-12">
            {achievements.map((stat, i) => (
              <div key={stat.label} className="text-center animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="font-display text-4xl md:text-5xl font-bold mb-2" style={{ color: '#F45B5B' }}>{stat.metric}</div>
                <p className="text-gray-300 text-lg">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" aria-labelledby="academics-cta-title">
        <div className="container text-center">
          <h2 id="academics-cta-title" className="section-title font-display animate-fade-in-up">Ready to Begin Your Child's Journey?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mt-4 mb-10 animate-fade-in-up delay-1">
            Join a community where academic excellence meets character formation. Schedule a visit or start your application today.
          </p>
          <div className="flex flex-wrap gap-4 justify-center animate-fade-in-up delay-2">
            <CTAButton href="/admissions" variant="primary">Apply Now</CTAButton>
            <Link href="/contact" className="btn btn-ghost text-lg px-8 py-3">Book a Campus Tour</Link>
            <Link href="/about" className="btn btn-accent text-lg px-8 py-3">Learn More About Us</Link>
          </div>
        </div>
      </section>
    </main>
  )
}