import { Metadata } from 'next';
import Link from 'next/link';
import { personalInfo } from '@/lib/data';
import { getSiteUrl } from '@/lib/site';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contacto',
  description: `Ponte en contacto con ${personalInfo.name}. Envía un mensaje o conéctate por redes sociales.`,
  openGraph: {
    title: `Contacto - ${personalInfo.name}`,
    description: `Ponte en contacto con ${personalInfo.name}`,
    url: `${getSiteUrl()}/contact`,
  },
};

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Contacto</h1>
        <p className="text-lg text-gray-600 mb-12">
          ¿Tienes un proyecto en mente o quieres colaborar? Escríbeme y te
          responderé lo antes posible.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Envíame un mensaje
            </h2>
            <ContactForm />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Información de contacto
            </h2>
            <ul className="space-y-4 text-gray-700">
              <li>
                <span className="font-medium text-gray-900">Email:</span>
                <br />
                <Link
                  href={`mailto:${personalInfo.email}`}
                  className="text-blue-600 hover:text-blue-800"
                >
                  {personalInfo.email}
                </Link>
              </li>
              <li>
                <span className="font-medium text-gray-900">GitHub:</span>
                <br />
                <Link
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800"
                >
                  {personalInfo.github}
                </Link>
              </li>
              <li>
                <span className="font-medium text-gray-900">LinkedIn:</span>
                <br />
                <Link
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800"
                >
                  {personalInfo.linkedin}
                </Link>
              </li>
            </ul>

            <div className="mt-8 p-6 bg-blue-50 rounded-lg">
              <p className="text-blue-900 text-sm">
                También puedes visitar la sección{' '}
                <Link href="/about" className="font-medium underline">
                  Sobre Mí
                </Link>{' '}
                para conocer más sobre mi experiencia y habilidades.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
