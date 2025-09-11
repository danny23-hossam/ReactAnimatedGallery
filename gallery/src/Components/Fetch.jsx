import React, { useEffect, useState } from "react";
import "./Fetch.css";
import { motion } from "framer-motion";

const Fetch = () => {
  const parentVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      
      transition: { staggerChildren: 0.8 }
    }
  };

  const childVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      
    }
  };

  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch("images.json")
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, []);

  return (
    <>
      <h2>Gallery</h2>

      <motion.div
       key={user?.gallery?.length || 0}
        className="outdiv"
        variants={parentVariants}
        initial="hidden"
        animate="visible"
      >
        {user?.gallery ? (
          user.gallery.map((item, index) => (
            <motion.div
              className="card cards"
              key={index}
              variants={childVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              drag
              dragConstraints={{ top: -20, bottom: 20, right: 20, left: -20 }}
            >
              <img src={item.url} className="card-img-top pic" alt="" />
              <div className="card-body">
                <h5 className="card-title">{item.id}</h5>
                <p className="card-text">{item.caption}</p>
              </div>
            </motion.div>
          ))
        ) : (
          <p>Loading...</p>
        )}
      </motion.div>
    </>
  );
};

export default Fetch;
