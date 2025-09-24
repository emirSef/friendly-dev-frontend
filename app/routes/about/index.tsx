const AboutPage = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 bg-gray-900">
      {/* Intro */}
      <div className="flex flex-col md:flex-row md:items-start items-center gap-10 mb-12">
        <img
          src="/images/profile.jpg"
          alt="profile"
          className="w-40 h-40 rounded-full object-cover border-4 border-blue-500 shadow-md"
        />
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Hey 👋</h1>
          <p className="text-gray-300 text-lg">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Cum
            aspernatur similique error provident voluptas, mollitia culpa quam
            corporis at ad illo ratione autem fugiat nemo sequi!
          </p>
        </div>
      </div>
      {/* Bio Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-white mb-4">My Mission</h2>
        <p className="text-gray-300 leading-relaxed">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Est autem,
          veniam alias placeat vel inventore suscipit sed nisi doloribus quas
          accusantium, cum facere praesentium ab explicabo eum. Et, inventore
          suscipit?
        </p>
      </div>
      {/* Tech Stack */}
      <h2 className="text-2xl font-semibold text-white mb-4">🚀 Tech I Use</h2>
      <ul className="flex flex-wrap gap-4 text sm text-gray-300">
        {[
          "React",
          "Next.js",
          "Tailwind CSS",
          "Node.js",
          "Laravel",
          "Prisma",
          "MongoDB",
          "PostgreSQL",
          "AppWrite",
          "Docker",
        ].map((tech) => (
          <li key={tech} className="bg-gray-700 px-3 py-1 rounded-md">
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AboutPage;
