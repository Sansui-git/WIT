import Link from "next/link";
import Image from "next/image";
import { type Project, projectDateLabel } from "@/lib/projects";
import Icon from "./Icon";
import styles from "./ProjectCard.module.css";

/** A finished job, as a card that links to the job's own page. */
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/our-work/${project.slug}`} className={`card ${styles.card}`}>
      <div className={styles.photo}>
        <Image
          src={project.after}
          alt={`${project.kind} installed in ${project.town}`}
          fill
          sizes="(max-width: 620px) 100vw, (max-width: 960px) 50vw, 33vw"
          className={styles.img}
        />
        <span className={styles.tag}>{project.kind}</span>
      </div>
      <div className={styles.body}>
        <p className={styles.meta}>
          <Icon name="location" width={16} height={16} aria-hidden="true" />
          {project.town} &middot; {projectDateLabel(project)}
        </p>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <span className={styles.more}>
          See this project
          <Icon name="arrow-right" width={18} height={18} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
