import { getTranslations } from 'next-intl/server';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import StudyClock from '@/components/StudyClock';
import { BookOpen, Clock, Shield, Zap, GraduationCap } from 'lucide-react';
import Link from 'next/link';
import { educationalHierarchy } from '@/data/education';

export default async function LandingPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations('Index');
  const isAmharic = locale === 'am';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
            {t('title')}
          </div>
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <Link 
              href={`/${locale}/login`} 
              className="hidden md:block px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 transition-colors"
            >
              {t('login')}
            </Link>
            <Link 
              href={`/${locale}/signup`} 
              className="px-5 py-2 text-sm font-bold bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
            >
              {t('getStarted')}
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="py-20 px-4 text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight text-slate-900 dark:text-white leading-tight">
            {t('subtitle')}
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
            {t('description')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              href={`/${locale}/signup`} 
              className="w-full sm:w-auto px-10 py-4 bg-blue-600 text-white font-bold rounded-2xl text-lg hover:scale-105 transition-transform shadow-xl shadow-blue-600/30 text-center"
            >
              {t('getStarted')}
            </Link>
            <button className="w-full sm:w-auto px-10 py-4 bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 font-bold rounded-2xl text-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              {t('premium')}
            </button>
          </div>
        </section>

        {/* Grades Section */}
        <section className="py-20 bg-slate-100 dark:bg-slate-900/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center text-slate-900 dark:text-white">
              {t('educationalHierarchy')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {educationalHierarchy.map((grade) => (
                <div key={grade.id} className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mb-4 text-blue-600">
                    <GraduationCap size={24} />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">
                    {isAmharic ? `ክፍል ${grade.level}` : `Grade ${grade.level}`}
                    {grade.stream && (
                      <span className="ml-2 text-sm font-medium px-2 py-1 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 rounded-lg uppercase">
                        {grade.stream}
                      </span>
                    )}
                  </h3>
                  <p className="text-slate-500 text-sm">
                    {grade.subjects.length} {isAmharic ? 'ትምህርቶች' : 'Subjects'}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {grade.subjects.slice(0, 3).map(subject => (
                      <span key={subject.id} className="text-xs px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-md text-slate-600 dark:text-slate-400">
                        {isAmharic ? subject.name.am : subject.name.en}
                      </span>
                    ))}
                    {grade.subjects.length > 3 && <span className="text-xs text-slate-400">...</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Study Clock Demo */}
        <section className="py-20 border-y border-slate-200 dark:border-slate-800">
          <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                {t('studyClock')}
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400">
                Boost your focus with our built-in Pomodoro timer. Scientifically proven to improve retention and prevent burnout.
              </p>
              <ul className="space-y-4">
                {[
                  { icon: Clock, text: "Focus Intervals" },
                  { icon: Zap, text: "Productivity Tracking" },
                  { icon: Shield, text: "Minimalist Interface" }
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                    <item.icon className="text-blue-600" size={20} />
                    <span className="font-medium">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1 flex justify-center w-full">
              <StudyClock />
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12 text-slate-900 dark:text-white">{t('features')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {[
              { title: "Localized Content", desc: "Access curriculum-aligned materials in English and Amharic." },
              { title: "Offline Access", desc: "Download resources and study anywhere with PWA technology." },
              { title: "Progress Analytics", desc: "Visualize your academic journey with detailed insights." }
            ].map((feature, i) => (
              <div key={i} className="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-blue-600/20 transition-all shadow-sm">
                <div className="w-12 h-12 bg-blue-600/10 rounded-2xl flex items-center justify-center mb-6 text-blue-600">
                  <BookOpen size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="py-12 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4 text-center text-slate-500 dark:text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} Aksumawi. Empowering the next generation of Ethiopian excellence.</p>
        </div>
      </footer>
    </div>
  );
}
