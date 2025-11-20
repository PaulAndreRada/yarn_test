import { motion } from "motion/react"; 

interface VideoProps { 
    src: string;
    layoutId: string;
    controls: boolean;
    onClick: () => void;
}

export default function Video({src, layoutId, onClick, controls=false }: VideoProps ){ 
    
    function handleMouseEnter(e) { 
        if(controls) { return }
        else { e.currentTarget.play() }
    }

    function handleMouseLeave(e) { 
        if(controls) { return }
        else { 
            e.currentTarget.pause(); 
            e.currentTarget.currentTime = 0;
        }
    }
    
    return( 
        <motion.div
            className="mx-10 my-2 rounded-md cursor-pointer overflow-hidden"
            layoutId={layoutId}
            onClick={() => onClick()}
        >
     
            <video 
              width="1920" 
              height="1080" 
              preload="auto"
              controls={controls} 
              autoPlay={controls}
              muted 
              loop
              onMouseEnter={(e) => handleMouseEnter(e)}
              onMouseLeave={(e) => handleMouseLeave(e)}
            >
                <source src={src} type="video/mp4" />
            </video>
        </motion.div> 
    );
}