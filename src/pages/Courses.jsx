import FeaturedCourses from "../components/home/FeaturedCourses";

const Courses = () => {
  return (
    <div>
      <section className="bg-slate-950 py-24 text-white md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="font-semibold text-blue-300">
              Zainab PCB Repairing &amp; Training
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">
              PCB Repair Courses in Lahore &amp; Online
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              Explore PCB repair training online or in person in Lahore. Compare
              our hybrid single-phase inverter and inverter AC PCB repair
              courses, and contact us to discuss the course format and
              enrollment.
            </p>
          </div>
        </div>
      </section>
      <FeaturedCourses />
    </div>
  );
};

export default Courses;
