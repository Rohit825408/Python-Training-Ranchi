export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-12 px-4">
        <div className="flex flex-col md:flex-row items-center gap-4 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              About Python Training Ranchi
            </h1>
            <p className="text-lg text-gray-600">
              We provide comprehensive Python programming training in Ranchi, covering
              everything from basics to advanced frameworks. Our mission is to equip students
              with the skills they need to build successful careers in software development.
            </p>
          </div>

          <div className="w-full md:w-64 rounded-lg border border-border bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Our Impact</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-3xl font-bold text-primary">500+</div>
                <div className="text-sm text-gray-500">Students</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">15</div>
                <div className="text-sm text-gray-500">Courses</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Choose Us?</h2>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v6a2 2 0 002 2h2a2 2 0 002-2v-6a2 2 0 00-2-2H5a2 2 0 00-2-2v-6a2 2 0 00-2-2m0 0V5a2 2 0 00-2-2H5a2 2 0 00-2-2m7 14l7-7m-7 7h2m7-7a4 4 0 01-4 4 4 4 0 01-4-4h2a4 4 0 014-4 4 4 0 014 4z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Comprehensive Curriculum</h3>
                  <p className="text-gray-500">From Python fundamentals to advanced frameworks, our curriculum covers everything you need to become job-ready.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Hands-on Projects</h3>
                  <p className="text-gray-500">Build real-world Python projects throughout the course, from automation scripts to web applications.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6.213-5.238a9.963 9.963 0 010 14.425m0 0l-2.165 2.165m6.363-13.563L3 5l9 9-4.9 4.9m6.363 0L15 5l9 9-4.9 4.9m-5.686 9.316-2.165-2.165m0 0l2.165 2.165M9 10v10m11 0v-3.583a2.866 2.866 0 00-.95-.53m0 0h-13V4.583a2.866 2.866 0 01-.95-.53M5 12h14" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Flexible Learning</h3>
                  <p className="text-gray-500">Choose from weekday batches, weekend classes, or self-paced online learning to fit your schedule.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-lg border border-border p-6 bg-white shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Our Trainers</h3>

              <div className="grid grid-cols-2 gap-4">
                <TrainerCard
                  name="Rohit Sharma"
                  expertise="Django & Flask"
                  experience="5 years"
                  bio="Full-stack Python developer with 5 years of experience building web applications and APIs."
                />
                <TrainerCard
                  name="Priya Singh"
                  expertise="Data Science"
                  experience="3 years"
                  bio="Data scientist specializing in machine learning and predictive modeling using Python."
                />
              </div>
            </div>

            <div className="rounded-lg border border-border p-6 bg-white shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Testimonials</h3>

              <div className="space-y-4">
                <Testimonial
                  name="Ankit Kumar"
                  role="Software Developer"
                  text="The Python course transformed my career. From zero to building production web apps in just 3 months. Highly recommended!"
                />
                <Testimonial
                  name="Priya Singh"
                  role="Data Analyst"
                  text="Best training institute in Ranchi for Python. The hands-on projects and trainer support were invaluable."
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

interface TrainerCardProps {
  name: string;
  expertise: string;
  experience: string;
  bio: string;
}

function TrainerCard({ name, experience, bio }: TrainerCardProps) {
  return (
    <div className="rounded-lg border border-border p-4 bg-white shadow-sm">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-md flex items-center justify-center font-medium">RS</div>
        <div>
          <h4 className="font-medium text-gray-900">{name}</h4>
          <p className="text-sm text-gray-500">{experience} experience</p>
        </div>
      </div>
      <p className="text-sm text-gray-500">{bio}</p>
    </div>
  );
}

interface TestimonialProps {
  name: string;
  role: string;
  text: string;
}

function Testimonial({ name, role, text }: TestimonialProps) {
  return (
    <div className="rounded-lg border border-border p-6 bg-white shadow-sm">
      <div className="flex items-start gap-3">
        <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4l6-6m6 4l-6-6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <div>
          <p className="font-medium text-gray-900">{text}</p>
          <div className="mt-2 text-sm text-gray-500">
            <strong>{name}</strong> {role}
          </div>
        </div>
      </div>
    </div>
  );
}