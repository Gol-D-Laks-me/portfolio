import { motion, scale } from "framer-motion";
import { Tilt } from 'react-tilt'

import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { styles } from "../styles";


const ProjectCard = ({index, name, description, tags, image}) =>{
    return (
        <motion.div variants={fadeIn("up", "spring", index * 0.5, 0.75)}>
            <Tilt options={{max:45, scale:1, speed: 450}} className="bg-tertiary p-5 rounded-2xl sm:w-[360px] w-full">
                <div className="relative w-full h-[230px]">
                    <img src={image} alt={name} className="w-full h-full object-cover rounded-2xl"/>
                </div>
                <div className="mt-5">
                    <h3 className="text-white font-bold text-[20px]">{name}</h3>
                    <p className="mt-2 test-secondary test-[14px]">{description}</p>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                    {tags.map((tag)=> (
                        <p key={tag.name} className={`${tag.color} text-[12px]`}>#{tag.name}</p>
                    ))}
                </div>
            </Tilt>
        </motion.div>
    )
}

const Projects = () => {
    return (
        <>
            <motion.div variants={textVariant()}>
                <p className={styles.sectionSubText}>My Work</p>
                <h2 className={styles.sectionHeadText}>Projects.</h2>
            </motion.div>

            <div className="w-full flex">
                <motion.p variants={fadeIn()} className="mt-5 text-secondary text-[17px] max-w-5xl leading-[30px]">Here are some of the projects I've worked on, reflecting my interests in embedded systems, circuit design, and real-world problem solving through electronics and innovation.</motion.p>
            </div>

            <div className="mt-20 flex flex-wrap gap-7">
                {projects.map((project, index) => (
                    <ProjectCard key={`project-${index}`} {...project} />
                ))}
            </div>
        </>
    )
}

export default SectionWrapper(Projects, "project");