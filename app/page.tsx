"use client";

import { useState, useEffect } from "react";
import Video from "@/app/ui/video";
import { motion, AnimatePresence } from "motion/react"

// FauxData
const data = {
  videos: [
    {id: 0, src: 'beach.mp4', title: 'Beach'},
    {id: 1, src: 'mountain.mp4', title: 'Mountain'},
    {id: 2, src: 'ducks.mp4', title: 'Ducks'},
    {id: 3, src: 'point.mp4', title: 'Point'}, 
  ]
};

export default function Home() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null); 

  // Lock body scroll when overlay is open
  useEffect( () => { 
    if( selectedIndex !== null ){ 
      document.body.style.overflow = 'hidden'; 
    } else { 
      document.body.style.overflow = 'auto';
    }
    return ()=> { 
      // clean up
      document.body.style.overflow = 'auto';
    }
  }, [selectedIndex]); 


  return (
    <div className="bg-black min-h-screen font-sans"> 

      {/* Video Feed */}
      <div className="flex w-200 max-w-screen m-auto p-8 flex-col justify-start items-center">
        <h1 className="mt-2 mb-4 text-3xl font-medium tracking-tight text-white">
          My Videos
        </h1>
          { data.videos.map( (vid, index) => (
              <Video 
                controls={false}
                key={vid.id}
                src={vid.src}
                layoutId={`video-${vid.id}`}
                onClick={() => setSelectedIndex(index)} 
              />
            ))}
      </div>

      {/* Focused View Overwlay */}
      <AnimatePresence mode="wait"> 

          { selectedIndex !== null ? (

            <motion.div
              className="fixed inset-0 bg-black/70 z-40 flex justify-center items-center"
              initial ={{opacity: 0}}
              animate ={{opacity: 1}}
              exit={{opacity: 0}}
              onClick={() => setSelectedIndex(null)}
              onWheel={(e) => { 
                if(e.deltaY > 0){ 
                    setSelectedIndex(null);
                }
              }}
            >
              <motion.div
                drag="y"
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={{ top: 0.3, bottom: 0.3 }} 
                whileDrag={{
                  scale: 0.9, 
                  boxShadow: "0px 10px 20px rgba(0,0,0,0.2)"
                }}
                onDragEnd={(e, info) => {
                  // If dragged too far close focus mode
                  if (info.offset.y > 150){
                    setSelectedIndex(null);
                  }
                }}
                key={selectedIndex}
                exit={{ opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              > 

                <Video
                  src={data.videos[selectedIndex].src}
                  layoutId={`video-${data.videos[selectedIndex].id}`}
                  onClick={() => {}}
                  controls={true}
                />
              </motion.div>
            </motion.div> 
          ): null }

      </AnimatePresence>
    </div>
  );
}
