import { BrowserRouter } from 'react-router-dom';
import { Navbar, Hero, About, Workshops, Tech, Projects, Contact } from './components'
import { StarsCanvas } from './components/canvas';

function App() {


    return (
        <BrowserRouter>
            <div className='relative z-0 bg-primary'>
                <div className='bg-[url(/src/assets/herobg.png)] bg-cover bg-no-repeat bg-center'>
                    <Navbar />
                    <Hero />
                    <About />
                    <Workshops />
                    <Tech />
                    <Projects />
                    <div className='relative z-0'>
                        <Contact />
                        <StarsCanvas />
                    </div>
                </div>
            </div>
        </BrowserRouter>
    )
}

export default App
