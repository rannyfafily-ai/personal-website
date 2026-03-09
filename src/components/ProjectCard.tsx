interface Project {
  title: string
  brief: string
  situation: string
  task: string
  action: string
  result: string
  technologies: string[]
}

interface ProjectCardProps {
  project: Project
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 flex flex-col justify-between">
      
      <div>
        <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">
          {project.title}
        </h3>

        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
          {project.brief}
        </p>

        <div className="space-y-1 text-xs text-zinc-700 dark:text-zinc-300">
          <p><span className="font-semibold">Situation:</span> {project.situation}</p>
          <p><span className="font-semibold">Task:</span> {project.task}</p>
          <p><span className="font-semibold">Action:</span> {project.action}</p>
          <p><span className="font-semibold">Result:</span> {project.result}</p>
        </div>
      </div>

      <div className="mt-5">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 text-[10px] font-medium bg-zinc-200 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-3">
          <button className="px-4 py-2 text-xs font-medium rounded-lg bg-black text-white hover:bg-zinc-800 transition">
            Live Demo
          </button>
          <button className="px-4 py-2 text-xs font-medium rounded-lg border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition">
            GitHub
          </button>
        </div>
      </div>

    </div>
  )
}

export default ProjectCard