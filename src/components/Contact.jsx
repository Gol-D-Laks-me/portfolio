import { useState, useRef } from "react";
import { motion } from "framer-motion";
import emailjs from '@emailjs/browser';

import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

//template id: template_3jq29vr
//service id: service_61ge45v
//api key: b2MtvK1buzBwhsOg3

const Contact = () => {
    const formRef = useRef();
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: ""
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const {name, value} = e.target;
        setForm({...form, [name]: value});
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        emailjs.send(
            'service_61ge45v', 
            'template_3jq29vr', 
            {
                from_name: form.name,
                to_name: 'Lakshnama Shri',
                from_email: form.email,
                to_email: 'lakshmanashri956@gmail.com',
                message: form.message
            },
            'b2MtvK1buzBwhsOg3'
        ).then(()=>{
            setLoading(false);
            alert('Thank you. I will get back to you asap.');

            setForm({
                name: '',
                email: '',
                message: ''
            })
        }, (error)=>{
            setLoading(false);
            console.log(error);
            alert('Something went wrong');
        })
    };

    return (
        <div className="xl:mt-12 flex flex-col-reverse xl:flex-row gap-20 overflow-hidden">
            <motion.div variants={slideIn('left', 'tween', 0.2, 1)} className="flex-[0.75] bg-black-100 p-8 rounded-2xl">
                <p className={styles.sectionSubText}>Get in touch</p>
                <h3 className={styles.sectionHeadText}>Contact.</h3>
                <form ref={formRef} onSubmit={handleSubmit} className="mt-12 flex flex-col gap-8">
                    <label className="flex flex-col">
                        <span className="text-white font-medium mb-4">Name</span>
                        <input type="text" value={form.name} onChange={handleChange} name="name" placeholder="Your Name" className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outlined-none border-none font-medium" />
                    </label>
                    <label className="flex flex-col">
                        <span className="text-white font-medium mb-4">Email</span>
                        <input type="email" value={form.email} onChange={handleChange} name="email" placeholder="Your Email" className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outlined-none border-none font-medium" />
                    </label>
                    <label className="flex flex-col">
                        <span className="text-white font-medium mb-4">Message</span>
                        <textarea rows="7" value={form.message} onChange={handleChange} name="message" placeholder="What do you want to say?" className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outlined-none border-none font-medium" />
                    </label>
                    <button type="submit" className="bg-tertiary py-3 px-8 outline-none w-fit text-white font-bold shadow-md shadow-primary rounded-xl cursor-pointer">{loading ? 'Sending...' : 'Send'}</button>
                </form>
            </motion.div>

            <motion.div
                variants={slideIn("right", "tween", 0.2, 1)}
                className='xl:flex-1 xl:h-auto md:h-[550px] h-[350px]'
            >
                <EarthCanvas />
            </motion.div>
        </div>
    )
}

export default SectionWrapper(Contact);