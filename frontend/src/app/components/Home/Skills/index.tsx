'use client'

const Skills = () => {
  return (
    <section
      id="Skills"
      className="py-24 bg-testimonial dark:bg-darkmode bg-cover bg-center"
    >
      <div className="container mx-auto max-w-7xl px-4 text-center">
        <h2 className="mb-6">Skills & Competency</h2>

        <p className="text-gray-500 max-w-xl mx-auto">
          Skills and tools will be loaded dynamically from the database.
        </p>

        {/* placeholder cards */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 opacity-40">
          {[1, 2, 3].map(i => (
            <div
              key={i}
              className="bg-white dark:bg-darkHeroBg p-8 rounded-3xl shadow"
            >
              <div className="w-14 h-14 bg-primary/20 rounded-full mx-auto mb-4" />
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2" />
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-2/3 mx-auto" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
