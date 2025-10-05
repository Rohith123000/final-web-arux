import { BookOpen, Users, Award, Clock, Globe, HeadphonesIcon } from "lucide-react";

const features = [
  {
    name: 'Expert-Led Courses',
    description: 'Learn from industry professionals with real-world experience and proven track records.',
    icon: BookOpen,
  },
  {
    name: 'Interactive Learning',
    description: 'Engage with hands-on projects, quizzes, and assignments that reinforce your learning.',
    icon: Users,
  },
  {
    name: 'Certified Programs',
    description: 'Earn industry-recognized certificates that validate your skills and boost your career.',
    icon: Award,
  },
  {
    name: 'Learn at Your Pace',
    description: 'Access courses 24/7 and learn at your own schedule with lifetime access to materials.',
    icon: Clock,
  },
  {
    name: 'Global Community',
    description: 'Connect with learners worldwide and build your professional network.',
    icon: Globe,
  },
  {
    name: '24/7 Support',
    description: 'Get help when you need it with our dedicated support team and community forums.',
    icon: HeadphonesIcon,
  },
];

export function Features() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl sm:text-4xl tracking-tight text-gray-900">
            Why Choose Arux Hub?
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            We provide everything you need to succeed in your learning journey with cutting-edge technology and proven methodologies.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.name} className="flex flex-col">
                <dt className="flex items-center gap-x-3">
                  <feature.icon className="h-5 w-5 flex-none text-orange-600" aria-hidden="true" />
                  <span className="font-semibold leading-7 text-gray-900">{feature.name}</span>
                </dt>
                <dd className="mt-4 flex flex-auto flex-col leading-7 text-gray-600">
                  <p className="flex-auto">{feature.description}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}